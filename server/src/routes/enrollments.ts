import { Router } from 'express';
import pool from '../db';
import { authenticate, requireRole, type AuthRequest } from '../middleware';
import { z } from 'zod';

const router = Router();

const enrollCustomerSchema = z.object({
  customer_id: z.number(),
  scheme_id: z.number(),
  notes: z.string().optional(),
});

const updateProgressSchema = z.object({
  progress_percentage: z.number().min(0).max(100),
  status: z.enum(['pending', 'in_progress', 'documents_required', 'under_review', 'approved', 'rejected', 'completed']),
  notes: z.string().optional(),
});

// Get all enrollments (admin and superadmin)
router.get('/', authenticate, requireRole('admin', 'superadmin'), async (req: AuthRequest, res) => {
  try {
    const [enrollments] = await pool.execute(`
      SELECT 
        cs.*,
        c.name as customer_name,
        c.email as customer_email,
        s.name as scheme_name,
        s.type as scheme_type,
        a.name as admin_name
      FROM customer_schemes cs
      JOIN users c ON cs.customer_id = c.id
      JOIN schemes s ON cs.scheme_id = s.id
      JOIN users a ON cs.admin_id = a.id
      ORDER BY cs.created_at DESC
    `);
    res.json(enrollments);
  } catch (error) {
    console.error('Get enrollments error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get my enrollments (customer)
router.get('/my', authenticate, async (req: AuthRequest, res) => {
  try {
    if (req.user!.role !== 'customer') {
      return res.status(403).json({ error: 'Only customers can access this endpoint' });
    }

    const [enrollments] = await pool.execute(`
      SELECT 
        cs.*,
        s.name as scheme_name,
        s.description as scheme_description,
        s.type as scheme_type,
        a.name as admin_name
      FROM customer_schemes cs
      JOIN schemes s ON cs.scheme_id = s.id
      JOIN users a ON cs.admin_id = a.id
      WHERE cs.customer_id = ?
      ORDER BY cs.created_at DESC
    `, [req.user!.userId]);

    res.json(enrollments);
  } catch (error) {
    console.error('Get my enrollments error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get enrollment by ID
router.get('/:id', authenticate, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;

    let query = `
      SELECT 
        cs.*,
        c.name as customer_name,
        c.email as customer_email,
        s.name as scheme_name,
        s.description as scheme_description,
        s.type as scheme_type,
        a.name as admin_name
      FROM customer_schemes cs
      JOIN users c ON cs.customer_id = c.id
      JOIN schemes s ON cs.scheme_id = s.id
      JOIN users a ON cs.admin_id = a.id
      WHERE cs.id = ?
    `;

    // Customers can only see their own enrollments
    if (req.user!.role === 'customer') {
      query += ' AND cs.customer_id = ?';
      const [enrollments] = await pool.execute(query, [id, req.user!.userId]);
      const enrollmentList = enrollments as any[];
      if (enrollmentList.length === 0) {
        return res.status(404).json({ error: 'Enrollment not found' });
      }
      return res.json(enrollmentList[0]);
    }

    const [enrollments] = await pool.execute(query, [id]);
    const enrollmentList = enrollments as any[];
    
    if (enrollmentList.length === 0) {
      return res.status(404).json({ error: 'Enrollment not found' });
    }

    res.json(enrollmentList[0]);
  } catch (error) {
    console.error('Get enrollment error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Enroll customer in scheme (admin and superadmin)
router.post('/', authenticate, requireRole('admin', 'superadmin'), async (req: AuthRequest, res) => {
  try {
    const { customer_id, scheme_id, notes } = enrollCustomerSchema.parse(req.body);

    // Verify customer exists and has customer role
    const [customers] = await pool.execute(
      'SELECT id FROM users WHERE id = ? AND role = ?',
      [customer_id, 'customer']
    );

    if ((customers as any[]).length === 0) {
      return res.status(400).json({ error: 'Customer not found' });
    }

    // Verify scheme exists
    const [schemes] = await pool.execute('SELECT id FROM schemes WHERE id = ?', [scheme_id]);

    if ((schemes as any[]).length === 0) {
      return res.status(400).json({ error: 'Scheme not found' });
    }

    // Check if already enrolled
    const [existing] = await pool.execute(
      'SELECT id FROM customer_schemes WHERE customer_id = ? AND scheme_id = ?',
      [customer_id, scheme_id]
    );

    if ((existing as any[]).length > 0) {
      return res.status(400).json({ error: 'Customer already enrolled in this scheme' });
    }

    const [result] = await pool.execute(
      'INSERT INTO customer_schemes (customer_id, scheme_id, admin_id, notes) VALUES (?, ?, ?, ?)',
      [customer_id, scheme_id, req.user!.userId, notes || '']
    );

    const enrollmentId = (result as any).insertId;

    // Create notification for customer
    await pool.execute(
      `INSERT INTO notifications (user_id, title, message, type) VALUES (?, ?, ?, ?)`,
      [customer_id, 'Enrolled in Scheme', `You have been enrolled in a scheme. Check your dashboard for details.`, 'info']
    );

    res.status(201).json({
      message: 'Customer enrolled successfully',
      enrollment: { id: enrollmentId, customer_id, scheme_id, admin_id: req.user!.userId },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid input', details: error.errors });
    }
    console.error('Enroll customer error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update enrollment progress (admin and superadmin)
router.patch('/:id/progress', authenticate, requireRole('admin', 'superadmin'), async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const { progress_percentage, status, notes } = updateProgressSchema.parse(req.body);

    await pool.execute(
      'UPDATE customer_schemes SET progress_percentage = ?, status = ?, notes = ?, updated_at = NOW() WHERE id = ?',
      [progress_percentage, status, notes || '', id]
    );

    // Get enrollment details for notification
    const [enrollments] = await pool.execute(
      'SELECT customer_id, scheme_id FROM customer_schemes WHERE id = ?',
      [id]
    );

    if ((enrollments as any[]).length > 0) {
      const enrollment = (enrollments as any[])[0];
      
      // Create progress update entry
      await pool.execute(
        `INSERT INTO progress_updates (customer_scheme_id, title, description, created_by) VALUES (?, ?, ?, ?)`,
        [id, `Progress Updated: ${progress_percentage}%`, `Status changed to ${status}. ${notes || ''}`, req.user!.userId]
      );

      // Notify customer
      await pool.execute(
        `INSERT INTO notifications (user_id, title, message, type) VALUES (?, ?, ?, ?)`,
        [enrollment.customer_id, 'Progress Update', `Your scheme progress has been updated to ${progress_percentage}%. Status: ${status}`, 'info']
      );
    }

    res.json({ message: 'Progress updated successfully' });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid input', details: error.errors });
    }
    console.error('Update progress error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get progress updates for an enrollment
router.get('/:id/progress-updates', authenticate, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;

    // Verify access
    if (req.user!.role === 'customer') {
      const [enrollments] = await pool.execute(
        'SELECT id FROM customer_schemes WHERE id = ? AND customer_id = ?',
        [id, req.user!.userId]
      );
      if ((enrollments as any[]).length === 0) {
        return res.status(404).json({ error: 'Enrollment not found' });
      }
    }

    const [updates] = await pool.execute(`
      SELECT pu.*, u.name as created_by_name
      FROM progress_updates pu
      JOIN users u ON pu.created_by = u.id
      WHERE pu.customer_scheme_id = ?
      ORDER BY pu.created_at DESC
    `, [id]);

    res.json(updates);
  } catch (error) {
    console.error('Get progress updates error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

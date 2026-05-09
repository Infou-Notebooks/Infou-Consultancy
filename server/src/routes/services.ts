import { Router } from 'express';
import pool from '../db';
import { authenticate, requireRole, type AuthRequest } from '../middleware';
import { z } from 'zod';

const router = Router();

const createServiceSchema = z.object({
  service_name: z.string().min(2).max(255),
  description: z.string(),
  due_date: z.string(),
});

// Get service reminders for an enrollment
router.get('/:enrollmentId', authenticate, async (req: AuthRequest, res) => {
  try {
    const { enrollmentId } = req.params;

    // Verify access
    if (req.user!.role === 'customer') {
      const [enrollments] = await pool.execute(
        'SELECT id FROM customer_schemes WHERE id = ? AND customer_id = ?',
        [enrollmentId, req.user!.userId]
      );
      if ((enrollments as any[]).length === 0) {
        return res.status(404).json({ error: 'Enrollment not found' });
      }
    }

    const [services] = await pool.execute(
      'SELECT * FROM service_reminders WHERE customer_scheme_id = ? ORDER BY due_date ASC',
      [enrollmentId]
    );

    res.json(services);
  } catch (error) {
    console.error('Get services error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get upcoming services for customer
router.get('/upcoming/my', authenticate, async (req: AuthRequest, res) => {
  try {
    if (req.user!.role !== 'customer') {
      return res.status(403).json({ error: 'Only customers can access this endpoint' });
    }

    const [services] = await pool.execute(`
      SELECT sr.*, s.name as scheme_name, cs.id as customer_scheme_id
      FROM service_reminders sr
      JOIN customer_schemes cs ON sr.customer_scheme_id = cs.id
      JOIN schemes s ON cs.scheme_id = s.id
      WHERE cs.customer_id = ? AND sr.is_completed = false AND sr.due_date >= CURDATE()
      ORDER BY sr.due_date ASC
    `, [req.user!.userId]);

    res.json(services);
  } catch (error) {
    console.error('Get upcoming services error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create service reminder (admin and superadmin)
router.post('/:enrollmentId', authenticate, requireRole('admin', 'superadmin'), async (req: AuthRequest, res) => {
  try {
    const { enrollmentId } = req.params;
    const { service_name, description, due_date } = createServiceSchema.parse(req.body);

    // Verify enrollment exists
    const [enrollments] = await pool.execute(
      'SELECT id, customer_id FROM customer_schemes WHERE id = ?',
      [enrollmentId]
    );

    if ((enrollments as any[]).length === 0) {
      return res.status(404).json({ error: 'Enrollment not found' });
    }

    const enrollment = (enrollments as any[])[0];

    const [result] = await pool.execute(
      'INSERT INTO service_reminders (customer_scheme_id, service_name, description, due_date) VALUES (?, ?, ?, ?)',
      [enrollmentId, service_name, description, due_date]
    );

    // Notify customer
    await pool.execute(
      `INSERT INTO notifications (user_id, title, message, type) VALUES (?, ?, ?, ?)`,
      [enrollment.customer_id, 'Upcoming Service', `Service "${service_name}" scheduled for ${new Date(due_date).toLocaleDateString()}.`, 'info']
    );

    res.status(201).json({
      message: 'Service reminder created successfully',
      service: { id: (result as any).insertId, service_name, description, due_date },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid input', details: error.errors });
    }
    console.error('Create service error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Mark service as completed
router.patch('/:id/complete', authenticate, requireRole('admin', 'superadmin'), async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;

    await pool.execute(
      'UPDATE service_reminders SET is_completed = true WHERE id = ?',
      [id]
    );

    res.json({ message: 'Service marked as completed' });
  } catch (error) {
    console.error('Complete service error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

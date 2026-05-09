import { Router } from 'express';
import pool from '../db';
import { authenticate, requireRole, type AuthRequest } from '../middleware';
import { z } from 'zod';

const router = Router();

const requestDocumentSchema = z.object({
  name: z.string().min(2).max(255),
  description: z.string(),
});

const uploadDocumentSchema = z.object({
  file_path: z.string(),
});

// Request document from customer (admin and superadmin)
router.post('/request/:enrollmentId', authenticate, requireRole('admin', 'superadmin'), async (req: AuthRequest, res) => {
  try {
    const { enrollmentId } = req.params;
    const { name, description } = requestDocumentSchema.parse(req.body);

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
      'INSERT INTO documents (customer_scheme_id, name, description) VALUES (?, ?, ?)',
      [enrollmentId, name, description]
    );

    // Update enrollment status to documents_required
    await pool.execute(
      'UPDATE customer_schemes SET status = ?, updated_at = NOW() WHERE id = ?',
      ['documents_required', enrollmentId]
    );

    // Notify customer
    await pool.execute(
      `INSERT INTO notifications (user_id, title, message, type) VALUES (?, ?, ?, ?)`,
      [enrollment.customer_id, 'Document Request', `Document "${name}" is required. Please upload it in your dashboard.`, 'document_request']
    );

    res.status(201).json({
      message: 'Document requested successfully',
      document: { id: (result as any).insertId, name, description },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid input', details: error.errors });
    }
    console.error('Request document error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get documents for an enrollment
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

    const [documents] = await pool.execute(`
      SELECT d.*, u.name as verified_by_name
      FROM documents d
      LEFT JOIN users u ON d.verified_by = u.id
      WHERE d.customer_scheme_id = ?
      ORDER BY d.created_at DESC
    `, [enrollmentId]);

    res.json(documents);
  } catch (error) {
    console.error('Get documents error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Upload document (customer)
router.post('/upload/:documentId', authenticate, async (req: AuthRequest, res) => {
  try {
    if (req.user!.role !== 'customer') {
      return res.status(403).json({ error: 'Only customers can upload documents' });
    }

    const { documentId } = req.params;
    const { file_path } = uploadDocumentSchema.parse(req.body);

    // Verify document belongs to customer
    const [documents] = await pool.execute(`
      SELECT d.id, d.customer_scheme_id, cs.customer_id
      FROM documents d
      JOIN customer_schemes cs ON d.customer_scheme_id = cs.id
      WHERE d.id = ?
    `, [documentId]);

    if ((documents as any[]).length === 0) {
      return res.status(404).json({ error: 'Document not found' });
    }

    const doc = (documents as any[])[0];
    if (doc.customer_id !== req.user!.userId) {
      return res.status(403).json({ error: 'Access denied' });
    }

    await pool.execute(
      'UPDATE documents SET file_path = ?, status = ?, uploaded_at = NOW() WHERE id = ?',
      [file_path, 'uploaded', documentId]
    );

    // Get admin to notify
    const [enrollments] = await pool.execute(
      'SELECT admin_id FROM customer_schemes WHERE id = ?',
      [doc.customer_scheme_id]
    );

    if ((enrollments as any[]).length > 0) {
      await pool.execute(
        `INSERT INTO notifications (user_id, title, message, type) VALUES (?, ?, ?, ?)`,
        [(enrollments as any[])[0].admin_id, 'Document Uploaded', 'A customer has uploaded a requested document.', 'info']
      );
    }

    res.json({ message: 'Document uploaded successfully' });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid input', details: error.errors });
    }
    console.error('Upload document error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Verify document (admin and superadmin)
router.post('/verify/:documentId', authenticate, requireRole('admin', 'superadmin'), async (req: AuthRequest, res) => {
  try {
    const { documentId } = req.params;
    const { status } = req.body; // 'verified' or 'rejected'

    if (!['verified', 'rejected'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    await pool.execute(
      'UPDATE documents SET status = ?, verified_at = NOW(), verified_by = ? WHERE id = ?',
      [status, req.user!.userId, documentId]
    );

    // Get customer to notify
    const [documents] = await pool.execute(`
      SELECT cs.customer_id, d.name
      FROM documents d
      JOIN customer_schemes cs ON d.customer_scheme_id = cs.id
      WHERE d.id = ?
    `, [documentId]);

    if ((documents as any[]).length > 0) {
      const doc = (documents as any[])[0];
      await pool.execute(
        `INSERT INTO notifications (user_id, title, message, type) VALUES (?, ?, ?, ?)`,
        [doc.customer_id, 'Document Verified', `Your document "${doc.name}" has been ${status}.`, status === 'verified' ? 'success' : 'warning']
      );
    }

    res.json({ message: 'Document status updated' });
  } catch (error) {
    console.error('Verify document error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

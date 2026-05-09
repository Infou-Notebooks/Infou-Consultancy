import { Router } from 'express';
import pool from '../db';
import { authenticate, requireRole, type AuthRequest } from '../middleware';
import { z } from 'zod';

const router = Router();

// Schema validation
const createSchemeSchema = z.object({
  name: z.string().min(2).max(255),
  description: z.string(),
  type: z.string().min(2).max(100),
});

// Get all schemes (admin and superadmin)
router.get('/', authenticate, requireRole('admin', 'superadmin'), async (req: AuthRequest, res) => {
  try {
    const [schemes] = await pool.execute(`
      SELECT s.*, u.name as created_by_name 
      FROM schemes s 
      JOIN users u ON s.created_by = u.id 
      ORDER BY s.created_at DESC
    `);
    res.json(schemes);
  } catch (error) {
    console.error('Get schemes error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get available schemes for customers
router.get('/available', authenticate, async (req: AuthRequest, res) => {
  try {
    const [schemes] = await pool.execute(
      'SELECT id, name, description, type FROM schemes ORDER BY name'
    );
    res.json(schemes);
  } catch (error) {
    console.error('Get available schemes error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create new scheme (admin and superadmin)
router.post('/', authenticate, requireRole('admin', 'superadmin'), async (req: AuthRequest, res) => {
  try {
    const { name, description, type } = createSchemeSchema.parse(req.body);

    const [result] = await pool.execute(
      'INSERT INTO schemes (name, description, type, created_by) VALUES (?, ?, ?, ?)',
      [name, description, type, req.user!.userId]
    );

    const schemeId = (result as any).insertId;

    res.status(201).json({
      message: 'Scheme created successfully',
      scheme: { id: schemeId, name, description, type, created_by: req.user!.userId },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid input', details: error.errors });
    }
    console.error('Create scheme error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update scheme
router.put('/:id', authenticate, requireRole('admin', 'superadmin'), async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const { name, description, type } = createSchemeSchema.parse(req.body);

    await pool.execute(
      'UPDATE schemes SET name = ?, description = ?, type = ?, updated_at = NOW() WHERE id = ?',
      [name, description, type, id]
    );

    res.json({ message: 'Scheme updated successfully' });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid input', details: error.errors });
    }
    console.error('Update scheme error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete scheme (superadmin only)
router.delete('/:id', authenticate, requireRole('superadmin'), async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;

    // Check if scheme is being used
    const [enrollments] = await pool.execute(
      'SELECT COUNT(*) as count FROM customer_schemes WHERE scheme_id = ?',
      [id]
    );

    if ((enrollments as any[])[0].count > 0) {
      return res.status(400).json({ error: 'Cannot delete scheme with existing enrollments' });
    }

    await pool.execute('DELETE FROM schemes WHERE id = ?', [id]);

    res.json({ message: 'Scheme deleted successfully' });
  } catch (error) {
    console.error('Delete scheme error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

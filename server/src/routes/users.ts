import { Router } from 'express';
import pool from '../db';
import { authenticate, requireRole, type AuthRequest } from '../middleware';
import { hashPassword } from '../auth';
import { z } from 'zod';

const router = Router();

const createUserSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
  name: z.string().min(2).max(100),
  role: z.enum(['admin', 'customer']),
});

// Get all users (admin and superadmin only)
router.get('/', authenticate, requireRole('admin', 'superadmin'), async (req: AuthRequest, res) => {
  try {
    const [users] = await pool.execute(
      'SELECT id, email, name, role, created_at, updated_at FROM users ORDER BY created_at DESC'
    );
    res.json(users);
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Create new user (superadmin only)
router.post('/', authenticate, requireRole('superadmin'), async (req: AuthRequest, res) => {
  try {
    const { email, password, name, role } = createUserSchema.parse(req.body);

    // Check if user exists
    const [existingUsers] = await pool.execute(
      'SELECT id FROM users WHERE email = ?',
      [email]
    );

    if ((existingUsers as any[]).length > 0) {
      return res.status(400).json({ error: 'Email already registered' });
    }

    // Hash password and create user
    const hashedPassword = await hashPassword(password);
    
    const [result] = await pool.execute(
      'INSERT INTO users (email, password, name, role) VALUES (?, ?, ?, ?)',
      [email, hashedPassword, name, role]
    );

    const userId = (result as any).insertId;

    res.status(201).json({
      message: 'User created successfully',
      user: { id: userId, email, name, role },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid input', details: error.errors });
    }
    console.error('Create user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get current user profile
router.get('/me', authenticate, async (req: AuthRequest, res) => {
  try {
    const [users] = await pool.execute(
      'SELECT id, email, name, role, created_at, updated_at FROM users WHERE id = ?',
      [req.user!.userId]
    );

    const userList = users as any[];
    if (userList.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    res.json(userList[0]);
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Update user role (superadmin only)
router.patch('/:id/role', authenticate, requireRole('superadmin'), async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const { role } = req.body;

    if (!['admin', 'customer'].includes(role)) {
      return res.status(400).json({ error: 'Invalid role' });
    }

    // Prevent changing other superadmins
    const [targetUsers] = await pool.execute(
      'SELECT role FROM users WHERE id = ?',
      [id]
    );

    const targetList = targetUsers as any[];
    if (targetList.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (targetList[0].role === 'superadmin') {
      return res.status(403).json({ error: 'Cannot modify superadmin role' });
    }

    await pool.execute(
      'UPDATE users SET role = ?, updated_at = NOW() WHERE id = ?',
      [role, id]
    );

    res.json({ message: 'Role updated successfully' });
  } catch (error) {
    console.error('Update role error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete user (superadmin only)
router.delete('/:id', authenticate, requireRole('superadmin'), async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;

    // Prevent deleting superadmins
    const [targetUsers] = await pool.execute(
      'SELECT role FROM users WHERE id = ?',
      [id]
    );

    const targetList = targetUsers as any[];
    if (targetList.length === 0) {
      return res.status(404).json({ error: 'User not found' });
    }

    if (targetList[0].role === 'superadmin') {
      return res.status(403).json({ error: 'Cannot delete superadmin' });
    }

    await pool.execute('DELETE FROM users WHERE id = ?', [id]);

    res.json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Delete user error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;

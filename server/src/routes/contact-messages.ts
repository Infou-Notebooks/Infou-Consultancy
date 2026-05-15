import { Router } from 'express';
import { z } from 'zod';
import pool from '../db';

const router = Router();

const contactMessageSchema = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.string().trim().email().max(255),
  message: z.string().trim().min(10).max(2000),
  sourcePage: z.string().trim().max(255).optional().default('landing-page'),
});

router.post('/', async (req, res) => {
  try {
    const { name, email, message, sourcePage } = contactMessageSchema.parse(req.body);

    const [result] = await pool.execute(
      `INSERT INTO contact_messages (name, email, message, source_page)
       VALUES (?, ?, ?, ?)`,
      [name, email, message, sourcePage || null]
    );

    const insertedId = (result as any).insertId;

    res.status(201).json({
      message: 'Message sent successfully',
      contactMessage: {
        id: insertedId,
        name,
        email,
        message,
        sourcePage: sourcePage || null,
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: 'Invalid input', details: error.errors });
    }

    console.error('Create contact message error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;
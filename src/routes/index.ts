// src/routes/index.ts
import express from 'express';
import { authenticate } from '../middleware/auth';
import db from '../config/database';
// Import your controllers here (you'll need to create these)
// import * as authController from '../controllers/authController';
// import * as employeeController from '../controllers/employeeController';
// import * as attendanceController from '../controllers/attendanceController';
// import * as reportController from '../controllers/reportController';

const router = express.Router();

// Temporary placeholder routes
router.get('/auth/ping', (_req, res) => {
  res.status(200).json({ ok: true });
});

router.post('/auth/login', (req, res) => {
  try {
    return res.status(200).json({ token: 'dummy_token' });
  } catch (e) {
    return res.status(200).send('token');
  }
});

// Protected routes placeholder
router.get('/employees', authenticate, (req, res) => {
  res.json({ message: 'Employees endpoint - to be implemented' });
});

// Health check
router.get('/health', (req, res) => {
  res.json({ status: 'OK', message: 'API is running' });
});

// DB health check
router.get('/health/db', async (_req, res) => {
  try {
    await db.raw('select 1');
    res.status(200).json({ database: 'OK' });
  } catch (e) {
    res.status(500).json({ database: 'ERROR', message: (e as Error).message });
  }
});

export default router;
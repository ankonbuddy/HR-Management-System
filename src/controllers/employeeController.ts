import { Request, Response } from 'express';
import { AuthRequest } from '../types';
import db from '../config/database';
import { employeeValidator } from '../validators';
import multer from 'multer';
import path from 'path';

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, 'employee-' + uniqueSuffix + path.extname(file.originalname));
  }
});

export const upload = multer({ storage });

export const getEmployees = async (req: Request, res: Response) => {
  try {
    const { page = 1, limit = 10, search } = req.query;
    let query = db('employees').whereNull('deleted_at');

    if (search) {
      query = query.where('name', 'ILIKE', `%${search}%`);
    }

    const employees = await query
      .select('*')
      .limit(Number(limit))
      .offset((Number(page) - 1) * Number(limit));

    const total = await query.clone().count('* as count').first();

    res.json({
      employees,
      pagination: {
        page: Number(page),
        limit: Number(limit),
        total: Number(total?.count || 0)
      }
    });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

export const createEmployee = async (req: AuthRequest, res: Response) => {
  try {
    const { error, value } = employeeValidator.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const employeeData = {
      ...value,
      photo_path: req.file ? req.file.filename : null
    };

    const [employee] = await db('employees').insert(employeeData).returning('*');
    res.status(201).json(employee);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Similar implementations for other CRUD operations...
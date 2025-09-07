// src/types/index.ts
import { Request } from 'express';
import { JwtPayload } from 'jsonwebtoken';

export interface AuthRequest extends Request {
  user?: JwtPayload & { id: number; email: string; name: string };
}

export interface Employee {
  id?: number;
  name: string;
  age: number;
  designation: string;
  hiring_date: Date;
  date_of_birth: Date;
  salary: number;
  photo_path?: string;
  created_at?: Date;
  updated_at?: Date;
  deleted_at?: Date;
}

export interface Attendance {
  id?: number;
  employee_id: number;
  date: Date;
  check_in_time: string;
  created_at?: Date;
  updated_at?: Date;
}

export interface HRUser {
  id?: number;
  email: string;
  password_hash: string;
  name: string;
  created_at?: Date;
  updated_at?: Date;
}

export interface MonthlyReport {
  employee_id: number;
  name: string;
  days_present: number;
  times_late: number;
}
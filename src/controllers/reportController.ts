import { Request, Response } from 'express';
import db from '../config/database';

export const getMonthlyAttendance = async (req: Request, res: Response) => {
  try {
    const { month, employee_id } = req.query;
    
    if (!month) {
      return res.status(400).json({ error: 'Month parameter is required' });
    }

    const startDate = `${month}-01`;
    const endDate = `${month}-31`;

    let query = db('attendance')
      .join('employees', 'attendance.employee_id', 'employees.id')
      .whereBetween('attendance.date', [startDate, endDate])
      .whereNull('employees.deleted_at')
      .select(
        'attendance.employee_id',
        'employees.name',
        db.raw('COUNT(attendance.id) as days_present'),
        db.raw(`SUM(CASE WHEN attendance.check_in_time > '09:45:00' THEN 1 ELSE 0 END) as times_late`)
      )
      .groupBy('attendance.employee_id', 'employees.name');

    if (employee_id) {
      query = query.where('attendance.employee_id', Number(employee_id));
    }

    const report = await query;

    res.json(report);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
};
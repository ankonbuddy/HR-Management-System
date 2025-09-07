import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import './Attendance.css';

interface AttendanceRecord {
  id: number;
  employee_id: number;
  employee_name: string;
  date: string;
  check_in_time: string;
}

interface Employee {
  id: number;
  name: string;
}

const Attendance: React.FC = () => {
  const [attendance, setAttendance] = useState<AttendanceRecord[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [showMarkForm, setShowMarkForm] = useState(false);
  const [formData, setFormData] = useState({
    employee_id: '',
    date: new Date().toISOString().split('T')[0],
    check_in_time: new Date().toTimeString().split(' ')[0].substring(0, 5)
  });

  useEffect(() => {
    loadAttendance();
    loadEmployees();
  }, []);

  const loadAttendance = async () => {
    try {
      const response = await api.getAttendance();
      setAttendance(response.data);
    } catch (error) {
      console.error('Error loading attendance:', error);
    }
  };

  const loadEmployees = async () => {
    try {
      const response = await api.getEmployees();
      setEmployees(response.data.employees || response.data);
    } catch (error) {
      console.error('Error loading employees:', error);
    }
  };

  const handleMarkAttendance = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await api.markAttendance({
        employee_id: parseInt(formData.employee_id),
        date: formData.date,
        check_in_time: formData.check_in_time + ':00'
      });
      setShowMarkForm(false);
      setFormData({
        employee_id: '',
        date: new Date().toISOString().split('T')[0],
        check_in_time: new Date().toTimeString().split(' ')[0].substring(0, 5)
      });
      loadAttendance();
    } catch (error) {
      console.error('Error marking attendance:', error);
    }
  };

  const isLate = (time: string) => {
    const [hours, minutes] = time.split(':').map(Number);
    return hours > 9 || (hours === 9 && minutes > 45);
  };

  return (
    <div className="attendance">
      <div className="header">
        <h2>Attendance Management</h2>
        <button onClick={() => setShowMarkForm(true)} className="btn-primary">
          Mark Attendance
        </button>
      </div>

      {showMarkForm && (
        <div className="modal">
          <div className="modal-content">
            <h3>Mark Attendance</h3>
            <form onSubmit={handleMarkAttendance}>
              <select
                value={formData.employee_id}
                onChange={(e) => setFormData({ ...formData, employee_id: e.target.value })}
                required
              >
                <option value="">Select Employee</option>
                {employees.map((employee) => (
                  <option key={employee.id} value={employee.id}>
                    {employee.name}
                  </option>
                ))}
              </select>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                required
              />
              <input
                type="time"
                value={formData.check_in_time}
                onChange={(e) => setFormData({ ...formData, check_in_time: e.target.value })}
                required
              />
              <div className="form-actions">
                <button type="submit">Mark Attendance</button>
                <button type="button" onClick={() => setShowMarkForm(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="attendance-list">
        <h3>Attendance Records</h3>
        <table>
          <thead>
            <tr>
              <th>Employee</th>
              <th>Date</th>
              <th>Check-in Time</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {attendance.map((record) => (
              <tr key={record.id}>
                <td>{record.employee_name}</td>
                <td>{new Date(record.date).toLocaleDateString()}</td>
                <td>{record.check_in_time}</td>
                <td>
                  <span className={`status ${isLate(record.check_in_time) ? 'late' : 'on-time'}`}>
                    {isLate(record.check_in_time) ? 'Late' : 'On Time'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Attendance;
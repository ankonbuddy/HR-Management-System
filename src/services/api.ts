import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

export const api = {
  // Auth
  login: (credentials: { email: string; password: string }) =>
    axios.post(`${API_BASE_URL}/auth/login`, credentials),

  // Employees
  getEmployees: () => axios.get(`${API_BASE_URL}/employees`),
  createEmployee: (employee: FormData) => axios.post(`${API_BASE_URL}/employees`, employee),
  updateEmployee: (id: number, employee: FormData) => axios.put(`${API_BASE_URL}/employees/${id}`, employee),
  deleteEmployee: (id: number) => axios.delete(`${API_BASE_URL}/employees/${id}`),

  // Attendance
  getAttendance: (params?: any) => axios.get(`${API_BASE_URL}/attendance`, { params }),
  markAttendance: (data: { employee_id: number; date: string; check_in_time: string }) =>
    axios.post(`${API_BASE_URL}/attendance`, data),

  // Reports
  getMonthlyReport: (month: string, employeeId?: number) =>
    axios.get(`${API_BASE_URL}/reports/attendance`, {
      params: { month, employee_id: employeeId }
    })
};
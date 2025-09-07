import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import './EmployeeManagement.css';

interface Employee {
  id: number;
  name: string;
  age: number;
  designation: string;
  hiring_date: string;
  date_of_birth: string;
  salary: number;
  photo_path?: string;
}

const EmployeeManagement: React.FC = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState<Employee | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    age: '',
    designation: '',
    hiring_date: '',
    date_of_birth: '',
    salary: '',
    photo: null as File | null
  });

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {
    try {
      const response = await api.getEmployees();
      setEmployees(response.data.employees || response.data);
    } catch (error) {
      console.error('Error loading employees:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const formDataToSend = new FormData();
    Object.entries(formData).forEach(([key, value]) => {
      if (value !== null && value !== '') {
        formDataToSend.append(key, value as string);
      }
    });

    try {
      if (editingEmployee) {
        await api.updateEmployee(editingEmployee.id, formDataToSend);
      } else {
        await api.createEmployee(formDataToSend);
      }
      setShowForm(false);
      setEditingEmployee(null);
      setFormData({
        name: '',
        age: '',
        designation: '',
        hiring_date: '',
        date_of_birth: '',
        salary: '',
        photo: null
      });
      loadEmployees();
    } catch (error) {
      console.error('Error saving employee:', error);
    }
  };

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await api.deleteEmployee(id);
        loadEmployees();
      } catch (error) {
        console.error('Error deleting employee:', error);
      }
    }
  };

  return (
    <div className="employee-management">
      <div className="header">
        <h2>Employee Management</h2>
        <button onClick={() => setShowForm(true)} className="btn-primary">
          Add Employee
        </button>
      </div>

      {showForm && (
        <div className="modal">
          <div className="modal-content">
            <h3>{editingEmployee ? 'Edit' : 'Add'} Employee</h3>
            <form onSubmit={handleSubmit}>
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
              />
              <input
                type="number"
                placeholder="Age"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                required
              />
              <input
                type="text"
                placeholder="Designation"
                value={formData.designation}
                onChange={(e) => setFormData({ ...formData, designation: e.target.value })}
                required
              />
              <input
                type="date"
                placeholder="Hiring Date"
                value={formData.hiring_date}
                onChange={(e) => setFormData({ ...formData, hiring_date: e.target.value })}
                required
              />
              <input
                type="date"
                placeholder="Date of Birth"
                value={formData.date_of_birth}
                onChange={(e) => setFormData({ ...formData, date_of_birth: e.target.value })}
                required
              />
              <input
                type="number"
                placeholder="Salary"
                value={formData.salary}
                onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
                required
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setFormData({ ...formData, photo: e.target.files?.[0] || null })}
              />
              <div className="form-actions">
                <button type="submit">Save</button>
                <button type="button" onClick={() => setShowForm(false)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div className="employees-grid">
        {employees.map((employee) => (
          <div key={employee.id} className="employee-card">
            {employee.photo_path && (
              <img 
                src={`http://localhost:3001/uploads/${employee.photo_path}`} 
                alt={employee.name}
                className="employee-photo"
              />
            )}
            <h3>{employee.name}</h3>
            <p>Age: {employee.age}</p>
            <p>Designation: {employee.designation}</p>
            <p>Salary: ${employee.salary}</p>
            <div className="employee-actions">
              <button onClick={() => {
                setEditingEmployee(employee);
                setFormData({
                  name: employee.name,
                  age: employee.age.toString(),
                  designation: employee.designation,
                  hiring_date: employee.hiring_date,
                  date_of_birth: employee.date_of_birth,
                  salary: employee.salary.toString(),
                  photo: null
                });
                setShowForm(true);
              }}>
                Edit
              </button>
              <button onClick={() => handleDelete(employee.id)} className="btn-danger">
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmployeeManagement;
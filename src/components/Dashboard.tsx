import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Dashboard.css';

const Dashboard: React.FC = () => {
  const { logout } = useAuth();

  return (
    <div className="dashboard">
      <header>
        <h1>HR Management System</h1>
        <button onClick={logout}>Logout</button>
      </header>
      
      <nav className="main-nav">
        <Link to="/employees" className="nav-card">
          <h3>Employee Management</h3>
          <p>Manage employee records</p>
        </Link>
        
        <Link to="/attendance" className="nav-card">
          <h3>Attendance</h3>
          <p>Mark and view attendance</p>
        </Link>
        
        <Link to="/reports" className="nav-card">
          <h3>Reports</h3>
          <p>View monthly reports</p>
        </Link>
      </nav>
    </div>
  );
};

export default Dashboard;
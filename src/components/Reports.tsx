import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import './Reports.css';

interface MonthlyReport {
  employee_id: number;
  name: string;
  days_present: number;
  times_late: number;
}

const Reports: React.FC = () => {
  const [reports, setReports] = useState<MonthlyReport[]>([]);
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toISOString().slice(0, 7)
  );
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadReports();
  }, [selectedMonth]);

  const loadReports = async () => {
    setLoading(true);
    try {
      const response = await api.getMonthlyReport(selectedMonth);
      setReports(response.data);
    } catch (error) {
      console.error('Error loading reports:', error);
    }
    setLoading(false);
  };

  return (
    <div className="reports">
      <div className="header">
        <h2>Monthly Attendance Reports</h2>
        <div className="month-selector">
          <label htmlFor="month">Select Month:</label>
          <input
            type="month"
            id="month"
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="loading">Loading reports...</div>
      ) : (
        <div className="reports-grid">
          {reports.map((report) => (
            <div key={report.employee_id} className="report-card">
              <h3>{report.name}</h3>
              <div className="report-stats">
                <div className="stat">
                  <span className="stat-label">Days Present:</span>
                  <span className="stat-value">{report.days_present}</span>
                </div>
                <div className="stat">
                  <span className="stat-label">Times Late:</span>
                  <span className={`stat-value ${report.times_late > 0 ? 'late' : ''}`}>
                    {report.times_late}
                  </span>
                </div>
                <div className="stat">
                  <span className="stat-label">On Time Rate:</span>
                  <span className="stat-value">
                    {report.days_present > 0
                      ? `${Math.round(((report.days_present - report.times_late) / report.days_present) * 100)}%`
                      : 'N/A'}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {reports.length === 0 && !loading && (
        <div className="no-data">No attendance data available for selected month.</div>
      )}
    </div>
  );
};

export default Reports;
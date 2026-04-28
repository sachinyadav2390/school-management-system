import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import '../pages/AdminDashboard.css';

function StudentDashboard() {
  const { user, logout } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('attendance');
  
  const [attendance, setAttendance] = useState([]);
  const [grades, setGrades] = useState([]);
  const [fees, setFees] = useState([]);

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    try {
      if (activeTab === 'attendance') {
        const res = await axios.get('http://localhost:8001/operations/attendance');
        setAttendance(res.data);
      } else if (activeTab === 'grades') {
        const res = await axios.get('http://localhost:8001/operations/grades');
        setGrades(res.data);
      } else if (activeTab === 'fees') {
        const res = await axios.get('http://localhost:8001/operations/fees');
        setFees(res.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="admin-container">
      <nav className="admin-sidebar">
        <div className="sidebar-brand">
          <h2>Student Portal</h2>
        </div>
        <ul className="sidebar-nav">
          <li className={activeTab === 'attendance' ? 'active' : ''} onClick={() => setActiveTab('attendance')}>My Attendance</li>
          <li className={activeTab === 'grades' ? 'active' : ''} onClick={() => setActiveTab('grades')}>My Grades</li>
          <li className={activeTab === 'fees' ? 'active' : ''} onClick={() => setActiveTab('fees')}>Fee Status</li>
        </ul>
        <div className="sidebar-footer">
          <div className="user-info">Logged in as: <strong>{user?.username}</strong></div>
          <button onClick={logout} className="logout-btn">Sign Out</button>
        </div>
      </nav>
      
      <main className="admin-content">
        <header className="content-header">
          <h1>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Record</h1>
        </header>

        <section className="data-section">
          {activeTab === 'attendance' && (
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {attendance.map(a => (
                    <tr key={a.id}>
                      <td>{a.date}</td>
                      <td>
                        <span style={{
                          color: a.status === 'present' ? '#2ecc71' : '#e74c3c',
                          fontWeight: 'bold',
                          textTransform: 'uppercase'
                        }}>{a.status}</span>
                      </td>
                    </tr>
                  ))}
                  {attendance.length === 0 && <tr><td colSpan="2" className="empty-state">No attendance records found</td></tr>}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'grades' && (
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Exam ID</th>
                    <th>Subject</th>
                    <th>Marks Obtained</th>
                    <th>Max Marks</th>
                  </tr>
                </thead>
                <tbody>
                  {grades.map(g => (
                    <tr key={g.id}>
                      <td>{g.exam_id}</td>
                      <td>{g.subject}</td>
                      <td>{g.marks_obtained}</td>
                      <td>{g.max_marks}</td>
                    </tr>
                  ))}
                  {grades.length === 0 && <tr><td colSpan="4" className="empty-state">No grades available</td></tr>}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'fees' && (
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Due Date</th>
                    <th>Amount Due</th>
                    <th>Amount Paid</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {fees.map(f => (
                    <tr key={f.id}>
                      <td>{f.due_date}</td>
                      <td>${f.amount_due}</td>
                      <td>${f.amount_paid}</td>
                      <td>
                        <span style={{
                          color: f.status === 'paid' ? '#2ecc71' : (f.status === 'partial' ? '#f39c12' : '#e74c3c'),
                          fontWeight: 'bold',
                          textTransform: 'uppercase'
                        }}>{f.status}</span>
                      </td>
                    </tr>
                  ))}
                  {fees.length === 0 && <tr><td colSpan="4" className="empty-state">No fee records found</td></tr>}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default StudentDashboard;

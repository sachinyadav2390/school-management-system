import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import '../pages/AdminDashboard.css'; // Reuse CSS for layout

function TeacherDashboard() {
  const { user, logout } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('attendance');
  
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [grades, setGrades] = useState([]);

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    try {
      if (students.length === 0) {
        const studentRes = await axios.get('http://localhost:8001/students/');
        setStudents(studentRes.data);
      }
      if (activeTab === 'attendance') {
        const res = await axios.get('http://localhost:8001/operations/attendance');
        setAttendance(res.data);
      } else if (activeTab === 'grades') {
        const res = await axios.get('http://localhost:8001/operations/grades');
        setGrades(res.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  const markAttendance = async (studentId, status) => {
    try {
      await axios.post('http://localhost:8001/operations/attendance', {
        student_id: studentId,
        date: new Date().toISOString().split('T')[0],
        status: status
      });
      fetchData(); // refresh
    } catch(err) { console.error(err); }
  }

  return (
    <div className="admin-container">
      <nav className="admin-sidebar">
        <div className="sidebar-brand">
          <h2>Teacher Portal</h2>
        </div>
        <ul className="sidebar-nav">
          <li className={activeTab === 'attendance' ? 'active' : ''} onClick={() => setActiveTab('attendance')}>Mark Attendance</li>
          <li className={activeTab === 'grades' ? 'active' : ''} onClick={() => setActiveTab('grades')}>Manage Grades</li>
        </ul>
        <div className="sidebar-footer">
          <div className="user-info">Logged in as: <strong>{user?.username}</strong></div>
          <button onClick={logout} className="logout-btn">Sign Out</button>
        </div>
      </nav>
      
      <main className="admin-content">
        <header className="content-header">
          <h1>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Dashboard</h1>
        </header>

        <section className="data-section">
          {activeTab === 'attendance' && (
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Student Name</th>
                    <th>Today's Date</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map(s => (
                    <tr key={s.id}>
                      <td>{s.first_name} {s.last_name}</td>
                      <td>{new Date().toLocaleDateString()}</td>
                      <td>
                        <button onClick={() => markAttendance(s.id, 'present')} style={{marginRight:'10px', background:'#2ecc71', color:'white', padding:'5px 10px', border:'none', borderRadius:'4px', cursor:'pointer'}}>Present</button>
                        <button onClick={() => markAttendance(s.id, 'absent')} style={{background:'#e74c3c', color:'white', padding:'5px 10px', border:'none', borderRadius:'4px', cursor:'pointer'}}>Absent</button>
                      </td>
                    </tr>
                  ))}
                  {students.length === 0 && <tr><td colSpan="3" className="empty-state">No students assigned</td></tr>}
                </tbody>
              </table>
              
              <h3 style={{marginTop: '40px', color: '#2c3e50'}}>Recent Records</h3>
              <table className="data-table">
                <thead>
                  <tr>
                    <th>Student ID</th>
                    <th>Date</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {attendance.map(a => (
                    <tr key={a.id}>
                      <td>{a.student_id}</td>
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
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'grades' && (
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Student ID</th>
                    <th>Exam ID</th>
                    <th>Subject</th>
                    <th>Marks</th>
                  </tr>
                </thead>
                <tbody>
                  {grades.map(g => (
                    <tr key={g.id}>
                      <td>{g.id}</td>
                      <td>{g.student_id}</td>
                      <td>{g.exam_id}</td>
                      <td>{g.subject}</td>
                      <td>{g.marks_obtained} / {g.max_marks}</td>
                    </tr>
                  ))}
                  {grades.length === 0 && <tr><td colSpan="5" className="empty-state">No grades recorded</td></tr>}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default TeacherDashboard;

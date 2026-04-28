import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import './AdminDashboard.css';

function AdminDashboard() {
  const { user, logout } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('classes');
  
  const [classes, setClasses] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetchData();
  }, [activeTab]);

  const fetchData = async () => {
    try {
      if (activeTab === 'classes') {
        const res = await axios.get('http://localhost:8001/classes/');
        setClasses(res.data);
      } else if (activeTab === 'teachers') {
        const res = await axios.get('http://localhost:8001/teachers/');
        setTeachers(res.data);
      } else if (activeTab === 'students') {
        const res = await axios.get('http://localhost:8001/students/');
        setStudents(res.data);
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="admin-container">
      <nav className="admin-sidebar">
        <div className="sidebar-brand">
          <h2>Admin Panel</h2>
        </div>
        <ul className="sidebar-nav">
          <li className={activeTab === 'classes' ? 'active' : ''} onClick={() => setActiveTab('classes')}>Manage Classes</li>
          <li className={activeTab === 'teachers' ? 'active' : ''} onClick={() => setActiveTab('teachers')}>Manage Teachers</li>
          <li className={activeTab === 'students' ? 'active' : ''} onClick={() => setActiveTab('students')}>Manage Students</li>
        </ul>
        <div className="sidebar-footer">
          <div className="user-info">Logged in as: <strong>{user?.username}</strong></div>
          <button onClick={logout} className="logout-btn">Sign Out</button>
        </div>
      </nav>
      
      <main className="admin-content">
        <header className="content-header">
          <h1>{activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Registry</h1>
        </header>

        <section className="data-section">
          {activeTab === 'classes' && (
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Class Name</th>
                    <th>Section</th>
                  </tr>
                </thead>
                <tbody>
                  {classes.map(c => (
                    <tr key={c.id}>
                      <td>{c.id}</td>
                      <td>{c.name}</td>
                      <td>{c.section || '-'}</td>
                    </tr>
                  ))}
                  {classes.length === 0 && <tr><td colSpan="3" className="empty-state">No classes found</td></tr>}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'teachers' && (
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Hire Date</th>
                  </tr>
                </thead>
                <tbody>
                  {teachers.map(t => (
                    <tr key={t.id}>
                      <td>{t.id}</td>
                      <td>{t.first_name} {t.last_name}</td>
                      <td>{t.hire_date}</td>
                    </tr>
                  ))}
                  {teachers.length === 0 && <tr><td colSpan="3" className="empty-state">No teachers found</td></tr>}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'students' && (
            <div className="table-wrapper">
              <table className="data-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Class ID</th>
                    <th>Enrollment Date</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map(s => (
                    <tr key={s.id}>
                      <td>{s.id}</td>
                      <td>{s.first_name} {s.last_name}</td>
                      <td>{s.class_id || 'Not Assigned'}</td>
                      <td>{s.enrollment_date}</td>
                    </tr>
                  ))}
                  {students.length === 0 && <tr><td colSpan="4" className="empty-state">No students found</td></tr>}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default AdminDashboard;

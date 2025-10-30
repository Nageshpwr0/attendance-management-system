import React, { useState } from 'react';
import EmployeeList from './components/EmployeeList';
import DailyAttendance from './components/DailyAttendance';
import MonthlySummary from './components/MonthlySummary';
import HolidayManagement from './components/HolidayManagement';

export default function App() {
  const [tab, setTab] = useState('attendance');
  const [authenticated, setAuthenticated] = useState(false);
  const PASSWORD = 'admin123';

  const handleProtectedTab = (tabName) => {
    if (tabName === 'attendance') {
      setTab(tabName);
      return;
    }
    if (!authenticated) {
      const password = prompt('Enter password to access this section:');
      if (password === PASSWORD) {
        setAuthenticated(true);
        setTab(tabName);
      } else {
        alert('Incorrect password!');
      }
    } else {
      setTab(tabName);
    }
  };

  const styles = {
    app: {
      fontFamily: 'Arial, sans-serif',
      minHeight: '100vh',
      backgroundColor: '#f8f9fa'
    },
    header: {
      background: 'linear-gradient(135deg, #1976d2, #1565c0)',
      color: 'white',
      padding: '15px',
      textAlign: 'center',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
    },
    title: {
      margin: 0,
      fontSize: window.innerWidth < 768 ? '1.2rem' : '1.5rem'
    },
    nav: {
      background: 'white',
      padding: '10px',
      display: 'flex',
      gap: '8px',
      overflowX: 'auto',
      boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
    },
    navButton: {
      flex: '1',
      minWidth: '100px',
      padding: '12px 16px',
      border: 'none',
      borderRadius: '8px',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.2s',
      whiteSpace: 'nowrap'
    },
    activeButton: {
      background: '#1976d2',
      color: 'white'
    },
    inactiveButton: {
      background: '#e3f2fd',
      color: '#1976d2'
    }
  };

  return (
    <div style={styles.app}>
      <header style={styles.header}>
        <h1 style={styles.title}>Company Attendance System</h1>
      </header>
      <nav style={styles.nav}>
        <button 
          onClick={() => handleProtectedTab('attendance')} 
          style={{...styles.navButton, ...(tab === 'attendance' ? styles.activeButton : styles.inactiveButton)}}
        >
          Daily Attendance
        </button>
        <button 
          onClick={() => handleProtectedTab('summary')} 
          style={{...styles.navButton, ...(tab === 'summary' ? styles.activeButton : styles.inactiveButton)}}
        >
          🔒 Summary Report
        </button>
        <button 
          onClick={() => handleProtectedTab('employees')} 
          style={{...styles.navButton, ...(tab === 'employees' ? styles.activeButton : styles.inactiveButton)}}
        >
          🔒 Manage Employees
        </button>
        <button 
          onClick={() => handleProtectedTab('holidays')} 
          style={{...styles.navButton, ...(tab === 'holidays' ? styles.activeButton : styles.inactiveButton)}}
        >
          🔒 Holidays
        </button>
      </nav>
      <main>
        {tab === 'attendance' && <DailyAttendance />}
        {tab === 'summary' && <MonthlySummary />}
        {tab === 'employees' && <EmployeeList />}
        {tab === 'holidays' && <HolidayManagement />}
      </main>
    </div>
  );
}

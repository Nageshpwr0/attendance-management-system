import React, { useState, useEffect } from 'react';
import { getAttendanceByDate, punchAttendance } from '../utils/api';
import KarchiManagement from './KarchiManagement';

export default function DailyAttendance() {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [attendance, setAttendance] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [showKarchi, setShowKarchi] = useState(false);
  const isMobile = window.innerWidth < 768;

  useEffect(() => { loadAttendance(); }, [date]);

  const filteredAttendance = attendance.filter(emp => 
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.employee_id.toLowerCase().includes(searchTerm.toLowerCase())
  ).sort((a, b) => {
    const aMarked = a.status && a.status !== 'Not Marked';
    const bMarked = b.status && b.status !== 'Not Marked';
    if (!aMarked && bMarked) return -1;
    if (aMarked && !bMarked) return 1;
    return 0;
  });

  const startVoiceSearch = () => {
    if (!('webkitSpeechRecognition' in window) && !('SpeechRecognition' in window)) {
      alert('Voice search not supported in this browser');
      return;
    }
    const recognition = new (window.SpeechRecognition || window.webkitSpeechRecognition)();
    recognition.lang = 'en-US';
    recognition.onstart = () => setIsListening(true);
    recognition.onresult = (event) => {
      setSearchTerm(event.results[0][0].transcript);
      setIsListening(false);
    };
    recognition.onerror = () => setIsListening(false);
    recognition.onend = () => setIsListening(false);
    recognition.start();
  };

  const loadAttendance = async () => {
    const { data } = await getAttendanceByDate(date);
    setAttendance(data.map(emp => ({ ...emp, late_hours: emp.late_hours || 0, ot_hours: emp.ot_hours || 0 })));
  };

  const handlePunch = async (employee_id, status) => {
    const emp = attendance.find(e => e.employee_id === employee_id);
    await punchAttendance({ employee_id, date, status, late_hours: emp.late_hours, ot_hours: emp.ot_hours });
    setAttendance(prev => prev.map(e => e.employee_id === employee_id ? {...e, status} : e));
  };

  const handleLateOT = async (employee_id, type) => {
    const hours = prompt(`Enter ${type} hours:`);
    if (hours === null || isNaN(hours)) return;
    const emp = attendance.find(e => e.employee_id === employee_id);
    const data = { 
      employee_id, 
      date, 
      status: emp.status || 'Present',
      late_hours: type === 'Late' ? parseFloat(hours) : emp.late_hours,
      ot_hours: type === 'OT' ? parseFloat(hours) : emp.ot_hours
    };
    await punchAttendance(data);
    setAttendance(prev => prev.map(e => e.employee_id === employee_id ? {...e, late_hours: data.late_hours, ot_hours: data.ot_hours, status: data.status} : e));
  };

  const styles = {
    container: {
      padding: isMobile ? '15px' : '20px',
      maxWidth: '1200px',
      margin: '0 auto'
    },
    header: {
      display: 'flex',
      flexDirection: isMobile ? 'column' : 'row',
      alignItems: isMobile ? 'stretch' : 'center',
      gap: '15px',
      marginBottom: '20px'
    },
    searchContainer: {
      position: 'relative',
      marginBottom: '15px'
    },
    searchInput: {
      padding: '12px 50px 12px 12px',
      border: '2px solid #ddd',
      borderRadius: '8px',
      fontSize: '16px',
      width: '100%'
    },
    micButton: {
      position: 'absolute',
      right: '8px',
      top: '50%',
      transform: 'translateY(-50%)',
      background: isListening ? '#f44336' : '#1976d2',
      color: 'white',
      border: 'none',
      borderRadius: '50%',
      width: '36px',
      height: '36px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: '16px'
    },
    title: {
      margin: 0,
      color: '#333',
      fontSize: isMobile ? '1.3rem' : '1.5rem'
    },
    dateInput: {
      padding: '12px',
      border: '2px solid #ddd',
      borderRadius: '8px',
      fontSize: '16px',
      width: isMobile ? '100%' : 'auto'
    },
    card: {
      background: 'white',
      borderRadius: '12px',
      padding: '15px',
      marginBottom: '15px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      border: '1px solid #e0e0e0',
      transition: 'all 0.3s ease'
    },
    markedCard: {
      background: '#f8f9fa',
      opacity: '0.7',
      border: '1px solid #28a745'
    },
    employeeHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '12px',
      flexWrap: 'wrap',
      gap: '8px'
    },
    employeeName: {
      fontSize: '1.1rem',
      fontWeight: 'bold',
      color: '#333',
      margin: 0
    },
    employeeInfo: {
      fontSize: '0.9rem',
      color: '#666'
    },
    statusBadge: {
      padding: '6px 12px',
      borderRadius: '20px',
      fontSize: '0.85rem',
      fontWeight: 'bold',
      textAlign: 'center'
    },
    buttonGroup: {
      display: 'grid',
      gridTemplateColumns: 'repeat(5, 1fr)',
      gap: '6px',
      marginTop: '12px'
    },
    button: {
      flex: isMobile ? '1' : 'none',
      minWidth: isMobile ? 'auto' : '80px',
      padding: isMobile ? '8px 4px' : '10px 16px',
      border: 'none',
      borderRadius: '6px',
      fontSize: isMobile ? '11px' : '14px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.2s',
      textAlign: 'center'
    },
    presentBtn: { background: '#4caf50', color: 'white' },
    absentBtn: { background: '#f44336', color: 'white' },
    nightBtn: { background: '#9e9e9e', color: 'white' },
    lateBtn: { background: '#ff9800', color: 'white' },
    otBtn: { background: '#2196f3', color: 'white' },
    karchiBtn: { background: '#9c27b0', color: 'white', padding: '12px 24px', border: 'none', borderRadius: '8px', cursor: 'pointer', fontSize: '16px', fontWeight: '500' }
  };

  const getStatusStyle = (status) => {
    const base = styles.statusBadge;
    switch(status) {
      case 'Present': return {...base, background: '#e8f5e8', color: '#2e7d32'};
      case 'Absent': return {...base, background: '#ffebee', color: '#c62828'};
      case 'Night': return {...base, background: '#f3e5f5', color: '#7b1fa2'};
      default: return {...base, background: '#f5f5f5', color: '#666'};
    }
  };

  if (isMobile) {
    return (
      <div style={styles.container}>
        <div style={styles.header}>
          <h2 style={styles.title}>Daily Attendance</h2>
          <input 
            type="date" 
            value={date} 
            onChange={e => setDate(e.target.value)}
            style={styles.dateInput}
          />
        </div>
        
        <div style={styles.searchContainer}>
          <input
            type="text"
            placeholder="Search employee by name or ID..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            style={styles.searchInput}
          />
          <button
            onClick={startVoiceSearch}
            style={styles.micButton}
            title="Voice search"
          >
            {isListening ? '⏹' : '🎤'}
          </button>
        </div>
        
        {filteredAttendance.map(emp => {
          const isMarked = emp.status && emp.status !== 'Not Marked';
          return (
          <div key={emp.employee_id} style={{...styles.card, ...(isMarked ? styles.markedCard : {})}}>
            <div style={styles.employeeHeader}>
              <div style={{display: 'flex', alignItems: 'center', gap: '10px', flex: 1}}>
                {emp.photo && (
                  <img src={emp.photo} alt={emp.name} style={{width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover'}} />
                )}
                <div>
                  <h3 style={styles.employeeName}>{emp.name}</h3>
                  <div style={styles.employeeInfo}>
                    ID: {emp.employee_id} • {emp.department}
                  </div>
                </div>
              </div>
              <div style={getStatusStyle(emp.status)}>
                {emp.status === 'Night' ? 'Present + Night' : emp.status || 'Not Marked'}
              </div>
            </div>
            
            <div style={styles.buttonGroup}>
              <button 
                onClick={() => handlePunch(emp.employee_id, 'Present')} 
                style={{...styles.button, ...styles.presentBtn}}
              >
                Present
              </button>
              <button 
                onClick={() => handlePunch(emp.employee_id, 'Absent')} 
                style={{...styles.button, ...styles.absentBtn}}
              >
                Absent
              </button>
              <button 
                onClick={() => handlePunch(emp.employee_id, 'Night')} 
                style={{...styles.button, ...styles.nightBtn}}
              >
                Night
              </button>
              <button 
                onClick={() => handleLateOT(emp.employee_id, 'Late')} 
                style={{...styles.button, ...styles.lateBtn}}
              >
                Late
              </button>
              <button 
                onClick={() => handleLateOT(emp.employee_id, 'OT')} 
                style={{...styles.button, ...styles.otBtn}}
              >
                OT
              </button>
            </div>
          </div>
          );
        })}
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={styles.title}>Daily Attendance</h2>
        <input 
          type="date" 
          value={date} 
          onChange={e => setDate(e.target.value)}
          style={styles.dateInput}
        />
        <button onClick={() => setShowKarchi(true)} style={styles.karchiBtn}>Karchi</button>
      </div>
      {showKarchi && <KarchiManagement onClose={() => setShowKarchi(false)} />}
      
      <div style={{...styles.searchContainer, marginBottom: '20px'}}>
        <input
          type="text"
          placeholder="Search employee by name or ID..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          style={styles.searchInput}
        />
        <button
          onClick={startVoiceSearch}
          style={styles.micButton}
          title="Voice search"
        >
          {isListening ? '⏹' : '🎤'}
        </button>
      </div>
      
      <div style={{overflowX: 'auto'}}>
        <table style={{width: '100%', borderCollapse: 'collapse', background: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}>
          <thead>
            <tr style={{background: '#f5f5f5'}}>
              <th style={{padding: '15px', textAlign: 'left', borderBottom: '2px solid #ddd'}}>Name</th>
              <th style={{padding: '15px', textAlign: 'left', borderBottom: '2px solid #ddd'}}>ID</th>
              <th style={{padding: '15px', textAlign: 'left', borderBottom: '2px solid #ddd'}}>Department</th>
              <th style={{padding: '15px', textAlign: 'center', borderBottom: '2px solid #ddd'}}>Status</th>
              <th style={{padding: '15px', textAlign: 'center', borderBottom: '2px solid #ddd'}}>Actions</th>
              <th style={{padding: '15px', textAlign: 'center', borderBottom: '2px solid #ddd'}}>Late/OT</th>
            </tr>
          </thead>
          <tbody>
            {filteredAttendance.map(emp => {
              const isMarked = emp.status && emp.status !== 'Not Marked';
              return (
              <tr key={emp.employee_id} style={{borderBottom: '1px solid #eee', ...(isMarked ? {backgroundColor: '#f8f9fa', opacity: '0.7'} : {})}}>
                <td style={{padding: '15px', display: 'flex', alignItems: 'center', gap: '10px'}}>
                  {emp.photo && (
                    <img src={emp.photo} alt={emp.name} style={{width: '40px', height: '40px', borderRadius: '50%', objectFit: 'cover'}} />
                  )}
                  {emp.name}
                </td>
                <td style={{padding: '15px'}}>{emp.employee_id}</td>
                <td style={{padding: '15px'}}>{emp.department}</td>
                <td style={{padding: '15px', textAlign: 'center'}}>
                  <span style={getStatusStyle(emp.status)}>
                    {emp.status === 'Night' ? 'Present + Night' : emp.status || 'Not Marked'}
                  </span>
                </td>
                <td style={{padding: '15px', textAlign: 'center'}}>
                  <div style={{display: 'flex', gap: '5px', justifyContent: 'center'}}>
                    <button onClick={() => handlePunch(emp.employee_id, 'Present')} style={{...styles.button, ...styles.presentBtn}}>Present</button>
                    <button onClick={() => handlePunch(emp.employee_id, 'Absent')} style={{...styles.button, ...styles.absentBtn}}>Absent</button>
                    <button onClick={() => handlePunch(emp.employee_id, 'Night')} style={{...styles.button, ...styles.nightBtn}}>Night</button>
                  </div>
                </td>
                <td style={{padding: '15px', textAlign: 'center'}}>
                  <div style={{display: 'flex', gap: '5px', justifyContent: 'center'}}>
                    <button onClick={() => handleLateOT(emp.employee_id, 'Late')} style={{...styles.button, ...styles.lateBtn}}>Late ({emp.late_hours}h)</button>
                    <button onClick={() => handleLateOT(emp.employee_id, 'OT')} style={{...styles.button, ...styles.otBtn}}>OT ({emp.ot_hours}h)</button>
                  </div>
                </td>
              </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

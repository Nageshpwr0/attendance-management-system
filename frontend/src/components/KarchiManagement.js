import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function KarchiManagement({ onClose }) {
  const [employees, setEmployees] = useState([]);
  const [selectedMonth, setSelectedMonth] = useState(new Date().toISOString().slice(0, 7));
  const [karchiData, setKarchiData] = useState({});

  useEffect(() => {
    loadEmployees();
    loadKarchiData();
  }, [selectedMonth]);

  const loadEmployees = async () => {
    const { data } = await axios.get('http://localhost:5000/api/employees');
    setEmployees(data);
  };

  const loadKarchiData = async () => {
    const { data } = await axios.get(`http://localhost:5000/api/karchi/${selectedMonth}`);
    const karchiMap = {};
    data.forEach(k => {
      karchiMap[k.employee_id] = k.amount;
    });
    setKarchiData(karchiMap);
  };

  const handleKarchiChange = async (employeeId, amount) => {
    await axios.post('http://localhost:5000/api/karchi', {
      employee_id: employeeId,
      month: selectedMonth,
      amount: parseFloat(amount) || 0
    });
    setKarchiData({...karchiData, [employeeId]: amount});
  };

  const styles = {
    overlay: {
      position: 'fixed',
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      background: 'rgba(0,0,0,0.5)',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 1000
    },
    modal: {
      background: 'white',
      borderRadius: '12px',
      padding: '20px',
      maxWidth: '800px',
      width: '90%',
      maxHeight: '80vh',
      overflow: 'auto'
    },
    header: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '20px'
    },
    closeBtn: {
      background: '#f44336',
      color: 'white',
      border: 'none',
      borderRadius: '6px',
      padding: '8px 16px',
      cursor: 'pointer'
    },
    monthInput: {
      padding: '10px',
      border: '2px solid #ddd',
      borderRadius: '8px',
      fontSize: '16px',
      marginBottom: '20px'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse'
    },
    th: {
      padding: '12px',
      background: '#f5f5f5',
      borderBottom: '2px solid #ddd',
      textAlign: 'left'
    },
    td: {
      padding: '12px',
      borderBottom: '1px solid #eee'
    },
    input: {
      padding: '8px',
      border: '2px solid #ddd',
      borderRadius: '6px',
      width: '100px',
      fontSize: '14px'
    }
  };

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.modal} onClick={e => e.stopPropagation()}>
        <div style={styles.header}>
          <h2>Karchi Management</h2>
          <button onClick={onClose} style={styles.closeBtn}>Close</button>
        </div>

        <input
          type="month"
          value={selectedMonth}
          onChange={e => setSelectedMonth(e.target.value)}
          style={styles.monthInput}
        />

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Employee ID</th>
              <th style={styles.th}>Name</th>
              <th style={styles.th}>Department</th>
              <th style={styles.th}>Karchi Amount</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(emp => (
              <tr key={emp.employee_id}>
                <td style={styles.td}>{emp.employee_id}</td>
                <td style={styles.td}>{emp.name}</td>
                <td style={styles.td}>{emp.department}</td>
                <td style={styles.td}>
                  <input
                    type="number"
                    value={karchiData[emp.employee_id] || ''}
                    onChange={e => handleKarchiChange(emp.employee_id, e.target.value)}
                    placeholder="0"
                    style={styles.input}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

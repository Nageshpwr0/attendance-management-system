import React, { useState, useEffect } from 'react';
import { getHolidays, addHoliday, deleteHoliday } from '../utils/api';

export default function HolidayManagement() {
  const [holidays, setHolidays] = useState([]);
  const [form, setForm] = useState({ date: '', name: '' });
  const isMobile = window.innerWidth < 768;

  useEffect(() => { loadHolidays(); }, []);

  const loadHolidays = async () => {
    const { data } = await getHolidays();
    setHolidays(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addHoliday(form);
    setForm({ date: '', name: '' });
    loadHolidays();
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete holiday?')) {
      await deleteHoliday(id);
      loadHolidays();
    }
  };

  const styles = {
    container: { padding: isMobile ? '15px' : '20px', maxWidth: '1200px', margin: '0 auto' },
    title: { margin: '0 0 20px 0', color: '#333', fontSize: isMobile ? '1.3rem' : '1.5rem' },
    form: { background: 'white', padding: '20px', borderRadius: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', marginBottom: '20px', display: 'flex', flexDirection: isMobile ? 'column' : 'row', gap: '12px', alignItems: isMobile ? 'stretch' : 'flex-end' },
    input: { flex: '1', padding: '12px', border: '2px solid #ddd', borderRadius: '8px', fontSize: '16px' },
    submitBtn: { padding: '12px 24px', background: '#1976d2', color: 'white', border: 'none', borderRadius: '8px', fontSize: '16px', fontWeight: '500', cursor: 'pointer' },
    card: { background: 'white', borderRadius: '12px', padding: '15px', marginBottom: '12px', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    deleteBtn: { padding: '8px 16px', background: '#f44336', color: 'white', border: 'none', borderRadius: '6px', cursor: 'pointer' }
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Holiday Management</h2>
      
      <form onSubmit={handleSubmit} style={styles.form}>
        <input 
          type="date" 
          value={form.date} 
          onChange={e => setForm({...form, date: e.target.value})} 
          required 
          style={styles.input}
        />
        <input 
          placeholder="Holiday Name" 
          value={form.name} 
          onChange={e => setForm({...form, name: e.target.value})} 
          required 
          style={styles.input}
        />
        <button type="submit" style={styles.submitBtn}>Add Holiday</button>
      </form>

      {holidays.map(holiday => (
        <div key={holiday.id} style={styles.card}>
          <div>
            <div style={{fontWeight: 'bold'}}>{holiday.date}</div>
            <div style={{color: '#666'}}>{holiday.name}</div>
          </div>
          <button onClick={() => handleDelete(holiday.id)} style={styles.deleteBtn}>Delete</button>
        </div>
      ))}
    </div>
  );
}

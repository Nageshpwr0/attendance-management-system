import React, { useState, useEffect } from 'react';
import { getEmployees, addEmployee, updateEmployee, deleteEmployee } from '../utils/api';

export default function EmployeeList() {
  const [employees, setEmployees] = useState([]);
  const [form, setForm] = useState({ name: '', employee_id: '', department: '', phone: '', photo: '', salary: '', karchi: '' });
  const [editingId, setEditingId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const isMobile = window.innerWidth < 768;

  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    emp.employee_id.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => { loadEmployees(); }, []);

  const loadEmployees = async () => {
    const { data } = await getEmployees();
    setEmployees(data);
    if (!editingId) {
      const maxId = data.length > 0 ? Math.max(...data.map(e => parseInt(e.employee_id) || 0)) : 0;
      setForm(prev => ({...prev, employee_id: String(maxId + 1)}));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await updateEmployee(editingId, form);
      setEditingId(null);
    } else {
      await addEmployee(form);
    }
    setForm({ name: '', employee_id: '', department: '', phone: '', photo: '', salary: '', karchi: '' });
    await loadEmployees();
  };

  const handleEdit = (emp) => {
    setForm({ name: emp.name, employee_id: emp.employee_id, department: emp.department, phone: emp.phone || '', photo: emp.photo || '', salary: emp.salary || '', karchi: emp.karchi || '' });
    setEditingId(emp.employee_id);
  };

  const cancelEdit = () => {
    setForm({ name: '', employee_id: '', department: '', phone: '', photo: '', salary: '', karchi: '' });
    setEditingId(null);
    loadEmployees();
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          const maxSize = 400;
          if (width > height && width > maxSize) {
            height = (height * maxSize) / width;
            width = maxSize;
          } else if (height > maxSize) {
            width = (width * maxSize) / height;
            height = maxSize;
          }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx.drawImage(img, 0, 0, width, height);
          const compressed = canvas.toDataURL('image/jpeg', 0.7);
          setForm({...form, photo: compressed});
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete employee?')) {
      await deleteEmployee(id);
      loadEmployees();
    }
  };

  const styles = {
    container: {
      padding: isMobile ? '15px' : '20px',
      maxWidth: '1200px',
      margin: '0 auto'
    },
    title: {
      margin: '0 0 20px 0',
      color: '#333',
      fontSize: isMobile ? '1.3rem' : '1.5rem'
    },
    form: {
      background: 'white',
      padding: '20px',
      borderRadius: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      marginBottom: '20px',
      display: 'flex',
      flexDirection: isMobile ? 'column' : 'row',
      gap: '12px',
      alignItems: isMobile ? 'stretch' : 'flex-end',
      flexWrap: 'wrap'
    },
    input: {
      flex: '1',
      minWidth: '150px',
      padding: '12px',
      border: '2px solid #ddd',
      borderRadius: '8px',
      fontSize: '16px',
      outline: 'none',
      transition: 'border-color 0.2s'
    },
    submitBtn: {
      padding: '12px 24px',
      background: '#1976d2',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '16px',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'background 0.2s',
      minWidth: isMobile ? 'auto' : '120px'
    },
    card: {
      background: 'white',
      borderRadius: '12px',
      padding: '15px',
      marginBottom: '12px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      border: '1px solid #e0e0e0'
    },
    employeeHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      gap: '10px'
    },
    employeeName: {
      fontSize: '1.1rem',
      fontWeight: 'bold',
      color: '#333',
      margin: '0 0 5px 0'
    },
    employeeInfo: {
      fontSize: '0.9rem',
      color: '#666',
      lineHeight: '1.4'
    },
    deleteBtn: {
      padding: '8px 16px',
      background: '#f44336',
      color: 'white',
      border: 'none',
      borderRadius: '6px',
      fontSize: '14px',
      cursor: 'pointer',
      transition: 'background 0.2s',
      marginRight: '8px'
    },
    editBtn: {
      padding: '8px 16px',
      background: '#ff9800',
      color: 'white',
      border: 'none',
      borderRadius: '6px',
      fontSize: '14px',
      cursor: 'pointer',
      transition: 'background 0.2s'
    },
    cancelBtn: {
      padding: '12px 24px',
      background: '#9e9e9e',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '16px',
      fontWeight: '500',
      cursor: 'pointer',
      marginLeft: '8px'
    },
    photoInput: {
      flex: '1',
      minWidth: '150px',
      padding: '8px',
      border: '2px solid #ddd',
      borderRadius: '8px',
      fontSize: '16px'
    },
    photoPreview: {
      width: '50px',
      height: '50px',
      borderRadius: '50%',
      objectFit: 'cover',
      marginRight: '10px'
    }
  };

  if (isMobile) {
    return (
      <div style={styles.container}>
        <h2 style={styles.title}>Employee Management</h2>
        
        <form onSubmit={handleSubmit} style={{...styles.form, display: editingId ? 'none' : 'flex'}}>
          <input 
            placeholder="Full Name" 
            value={form.name} 
            onChange={e => setForm({...form, name: e.target.value})} 
            required 
            style={styles.input}
          />
          <input 
            placeholder="Employee ID (Auto)" 
            value={form.employee_id} 
            readOnly
            style={{...styles.input, backgroundColor: '#f0f0f0', cursor: 'not-allowed'}}
          />
          <input 
            placeholder="Department" 
            value={form.department} 
            onChange={e => setForm({...form, department: e.target.value})} 
            style={styles.input}
          />
          <input 
            placeholder="Phone Number" 
            value={form.phone} 
            onChange={e => setForm({...form, phone: e.target.value})} 
            style={styles.input}
            type="tel"
          />
          <input 
            placeholder="Salary" 
            value={form.salary} 
            onChange={e => setForm({...form, salary: e.target.value})} 
            style={styles.input}
            type="number"
          />
          <input 
            placeholder="Karchi" 
            value={form.karchi} 
            onChange={e => setForm({...form, karchi: e.target.value})} 
            style={styles.input}
            type="number"
          />
          <input 
            type="file" 
            accept="image/*" 
            onChange={handlePhotoChange}
            style={styles.photoInput}
          />
          <button type="submit" style={styles.submitBtn}>
            {editingId ? 'Update' : 'Add'} Employee
          </button>
          {editingId && (
            <button type="button" onClick={cancelEdit} style={styles.cancelBtn}>
              Cancel
            </button>
          )}
        </form>

        <input
          type="text"
          placeholder="Search employee by name or ID..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
          style={{...styles.input, marginBottom: '15px', width: '100%'}}
        />

        {filteredEmployees.map(emp => (
          <div key={emp.employee_id} style={styles.card}>
            {editingId === emp.employee_id ? (
              <form onSubmit={handleSubmit} style={{...styles.form, flexDirection: 'column', padding: 0}}>
                <input 
                  placeholder="Full Name" 
                  value={form.name} 
                  onChange={e => setForm({...form, name: e.target.value})} 
                  required 
                  style={styles.input}
                />
                <input 
                  placeholder="Department" 
                  value={form.department} 
                  onChange={e => setForm({...form, department: e.target.value})} 
                  style={styles.input}
                />
                <input 
                  placeholder="Phone Number" 
                  value={form.phone} 
                  onChange={e => setForm({...form, phone: e.target.value})} 
                  style={styles.input}
                  type="tel"
                />
                <input 
                  placeholder="Salary" 
                  value={form.salary} 
                  onChange={e => setForm({...form, salary: e.target.value})} 
                  style={styles.input}
                  type="number"
                />
                <input 
                  placeholder="Karchi" 
                  value={form.karchi} 
                  onChange={e => setForm({...form, karchi: e.target.value})} 
                  style={styles.input}
                  type="number"
                />
                <input 
                  type="file" 
                  accept="image/*" 
                  onChange={handlePhotoChange}
                  style={styles.photoInput}
                />
                <div style={{display: 'flex', gap: '10px'}}>
                  <button type="submit" style={styles.submitBtn}>Update</button>
                  <button type="button" onClick={cancelEdit} style={styles.cancelBtn}>Cancel</button>
                </div>
              </form>
            ) : (
            <div style={styles.employeeHeader}>
              <div style={{display: 'flex', alignItems: 'center'}}>
                {emp.photo && (
                  <img src={emp.photo} alt={emp.name} style={styles.photoPreview} />
                )}
                <div>
                  <h3 style={styles.employeeName}>{emp.name}</h3>
                  <div style={styles.employeeInfo}>
                    ID: {emp.employee_id}<br/>
                    Department: {emp.department || 'Not specified'}<br/>
                    Phone: {emp.phone || 'Not specified'}<br/>
                    Salary: {emp.salary || 'Not specified'}<br/>
                    Karchi: {emp.karchi || 'Not specified'}
                  </div>
                </div>
              </div>
              <div>
                <button 
                  onClick={() => handleEdit(emp)}
                  style={styles.editBtn}
                >
                  Edit
                </button>
                <button 
                  onClick={() => handleDelete(emp.employee_id)}
                  style={styles.deleteBtn}
                >
                  Delete
                </button>
              </div>
            </div>
            )}
          </div>
        ))}
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Employee Management</h2>
      
      <form onSubmit={handleSubmit} style={styles.form}>
        <input 
          placeholder="Full Name" 
          value={form.name} 
          onChange={e => setForm({...form, name: e.target.value})} 
          required 
          style={styles.input}
        />
        <input 
          placeholder="Employee ID (Auto)" 
          value={form.employee_id} 
          readOnly
          style={{...styles.input, backgroundColor: '#f0f0f0', cursor: 'not-allowed'}}
        />
        <input 
          placeholder="Department" 
          value={form.department} 
          onChange={e => setForm({...form, department: e.target.value})} 
          style={styles.input}
        />
        <input 
          placeholder="Phone Number" 
          value={form.phone} 
          onChange={e => setForm({...form, phone: e.target.value})} 
          style={styles.input}
          type="tel"
        />
        <input 
          placeholder="Salary" 
          value={form.salary} 
          onChange={e => setForm({...form, salary: e.target.value})} 
          style={styles.input}
          type="number"
        />
        <input 
          placeholder="Karchi" 
          value={form.karchi} 
          onChange={e => setForm({...form, karchi: e.target.value})} 
          style={styles.input}
          type="number"
        />
        <input 
          type="file" 
          accept="image/*" 
          onChange={handlePhotoChange}
          style={styles.photoInput}
        />
        <button type="submit" style={styles.submitBtn}>
          {editingId ? 'Update' : 'Add'} Employee
        </button>
        {editingId && (
          <button type="button" onClick={cancelEdit} style={styles.cancelBtn}>
            Cancel
          </button>
        )}
      </form>

      <input
        type="text"
        placeholder="Search employee by name or ID..."
        value={searchTerm}
        onChange={e => setSearchTerm(e.target.value)}
        style={{...styles.input, marginBottom: '20px', width: '100%', maxWidth: '400px'}}
      />

      <div style={{overflowX: 'auto'}}>
        <table style={{width: '100%', borderCollapse: 'collapse', background: 'white', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(0,0,0,0.1)'}}>
          <thead>
            <tr style={{background: '#f5f5f5'}}>
              <th style={{padding: '15px', textAlign: 'left', borderBottom: '2px solid #ddd'}}>Photo</th>
              <th style={{padding: '15px', textAlign: 'left', borderBottom: '2px solid #ddd'}}>Name</th>
              <th style={{padding: '15px', textAlign: 'left', borderBottom: '2px solid #ddd'}}>Employee ID</th>
              <th style={{padding: '15px', textAlign: 'left', borderBottom: '2px solid #ddd'}}>Department</th>
              <th style={{padding: '15px', textAlign: 'left', borderBottom: '2px solid #ddd'}}>Phone</th>
              <th style={{padding: '15px', textAlign: 'left', borderBottom: '2px solid #ddd'}}>Salary</th>
              <th style={{padding: '15px', textAlign: 'left', borderBottom: '2px solid #ddd'}}>Karchi</th>
              <th style={{padding: '15px', textAlign: 'center', borderBottom: '2px solid #ddd'}}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredEmployees.map(emp => (
              <tr key={emp.employee_id} style={{borderBottom: '1px solid #eee'}}>
                <td style={{padding: '15px'}}>
                  {emp.photo ? (
                    <img src={emp.photo} alt={emp.name} style={styles.photoPreview} />
                  ) : (
                    <div style={{width: '50px', height: '50px', borderRadius: '50%', background: '#f0f0f0', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '12px', color: '#666'}}>No Photo</div>
                  )}
                </td>
                <td style={{padding: '15px'}}>{emp.name}</td>
                <td style={{padding: '15px'}}>{emp.employee_id}</td>
                <td style={{padding: '15px'}}>{emp.department || 'Not specified'}</td>
                <td style={{padding: '15px'}}>{emp.phone || 'Not specified'}</td>
                <td style={{padding: '15px'}}>{emp.salary || '-'}</td>
                <td style={{padding: '15px'}}>{emp.karchi || '-'}</td>
                <td style={{padding: '15px', textAlign: 'center'}}>
                  <button 
                    onClick={() => handleEdit(emp)}
                    style={styles.editBtn}
                  >
                    Edit
                  </button>
                  <button 
                    onClick={() => handleDelete(emp.employee_id)}
                    style={styles.deleteBtn}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

import axios from 'axios';

const API = axios.create({ baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api' });

export const getEmployees = () => API.get('/employees');
export const addEmployee = (data) => API.post('/employees', data);
export const updateEmployee = (id, data) => API.put(`/employees/${id}`, data);
export const deleteEmployee = (id) => API.delete(`/employees/${id}`);
export const punchAttendance = (data) => API.post('/attendance/punch', data);
export const getAttendanceByDate = (date) => API.get(`/attendance/date/${date}`);
export const getMonthlySummary = (startDate, endDate) => API.get(`/attendance/summary?startDate=${startDate}&endDate=${endDate}`);
export const getDailyReport = (employeeId, startDate, endDate) => API.get(`/attendance/daily-report/${employeeId}?startDate=${startDate}&endDate=${endDate}`);
export const getHolidays = () => API.get('/holidays');
export const addHoliday = (data) => API.post('/holidays', data);
export const deleteHoliday = (id) => API.delete(`/holidays/${id}`);

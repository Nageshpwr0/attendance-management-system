const BASE_URL = 'http://localhost:5000/api';

export const api = {
  async getAllEmployees() {
    const response = await fetch(`${BASE_URL}/employees`);
    return response.json();
  },

  async getAttendanceByDate(date) {
    const response = await fetch(`${BASE_URL}/attendance/date/${date}`);
    return response.json();
  },

  async punchAttendance(data) {
    const response = await fetch(`${BASE_URL}/attendance/punch`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return response.json();
  },
};
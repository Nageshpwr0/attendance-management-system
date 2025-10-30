const db = require('../models/database');

exports.punchAttendance = (req, res) => {
  const { employee_id, date, status, notes, late_hours, ot_hours } = req.body;
  db.run(
    'INSERT OR REPLACE INTO attendance (employee_id, date, status, notes, late_hours, ot_hours, punch_time) VALUES (?, ?, ?, ?, ?, ?, CURRENT_TIMESTAMP)',
    [employee_id, date, status, notes || '', late_hours || 0, ot_hours || 0],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true, id: this.lastID });
    }
  );
};

exports.getAttendanceByDate = (req, res) => {
  const { date } = req.params;
  db.all(
    `SELECT e.name, e.employee_id, e.department, e.photo, a.status, a.late_hours, a.ot_hours
     FROM employees e
     LEFT JOIN attendance a ON e.employee_id = a.employee_id AND a.date = ?
     ORDER BY e.name`,
    [date],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
};

exports.getMonthlySummary = (req, res) => {
  const { startDate, endDate } = req.query;
  db.all(
    `SELECT e.employee_id, e.name, e.department,
       SUM(CASE WHEN a.status IN ('Present', 'Night') THEN 1 ELSE 0 END) as present,
       SUM(CASE WHEN a.status = 'Absent' THEN 1 ELSE 0 END) as absent,
       SUM(CASE WHEN a.status = 'Night' THEN 1 ELSE 0 END) as night,
       ROUND(SUM(COALESCE(a.late_hours, 0)), 2) as total_late_hours,
       ROUND(SUM(COALESCE(a.ot_hours, 0)), 2) as total_ot_hours
     FROM employees e
     LEFT JOIN attendance a ON e.employee_id = a.employee_id 
       AND a.date BETWEEN ? AND ?
     GROUP BY e.employee_id, e.name, e.department
     ORDER BY e.name`,
    [startDate, endDate],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
};

exports.getDailyReport = (req, res) => {
  const { employeeId } = req.params;
  const { startDate, endDate } = req.query;
  db.all(
    `SELECT a.date, a.status, a.late_hours, a.ot_hours, a.punch_time, h.name as holiday_name
     FROM attendance a
     LEFT JOIN holidays h ON a.date = h.date
     WHERE a.employee_id = ? AND a.date BETWEEN ? AND ?
     ORDER BY a.date`,
    [employeeId, startDate, endDate],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
};

const db = require('../models/database');

exports.getAllEmployees = (req, res) => {
  db.all('SELECT * FROM employees ORDER BY name', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
};

exports.addEmployee = (req, res) => {
  const { name, employee_id, department, phone, photo, salary, karchi } = req.body;
  db.run('INSERT INTO employees (name, employee_id, department, phone, photo, salary, karchi) VALUES (?, ?, ?, ?, ?, ?, ?)',
    [name, employee_id, department, phone, photo, salary, karchi],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, name, employee_id, department, phone, photo, salary, karchi });
    }
  );
};

exports.updateEmployee = (req, res) => {
  const { name, employee_id, department, phone, photo, salary, karchi } = req.body;
  db.run('UPDATE employees SET name = ?, department = ?, phone = ?, photo = ?, salary = ?, karchi = ? WHERE employee_id = ?',
    [name, department, phone, photo, salary, karchi, req.params.id],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ updated: this.changes, name, employee_id, department, phone, photo, salary, karchi });
    }
  );
};

exports.deleteEmployee = (req, res) => {
  db.run('DELETE FROM employees WHERE employee_id = ?', [req.params.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
};

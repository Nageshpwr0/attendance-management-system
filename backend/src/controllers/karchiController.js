const db = require('../models/database');

exports.saveKarchi = (req, res) => {
  const { employee_id, month, amount } = req.body;
  db.run(
    'INSERT OR REPLACE INTO karchi_records (employee_id, month, amount) VALUES (?, ?, ?)',
    [employee_id, month, amount],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ success: true });
    }
  );
};

exports.getKarchiByMonth = (req, res) => {
  const { month } = req.params;
  db.all(
    'SELECT * FROM karchi_records WHERE month = ?',
    [month],
    (err, rows) => {
      if (err) return res.status(500).json({ error: err.message });
      res.json(rows);
    }
  );
};

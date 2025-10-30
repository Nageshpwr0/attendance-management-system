const db = require('../models/database');

exports.getAllHolidays = (req, res) => {
  db.all('SELECT * FROM holidays ORDER BY date', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
};

exports.addHoliday = (req, res) => {
  const { date, name } = req.body;
  db.run('INSERT INTO holidays (date, name) VALUES (?, ?)',
    [date, name],
    function(err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ id: this.lastID, date, name });
    }
  );
};

exports.deleteHoliday = (req, res) => {
  db.run('DELETE FROM holidays WHERE id = ?', [req.params.id], function(err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ deleted: this.changes });
  });
};

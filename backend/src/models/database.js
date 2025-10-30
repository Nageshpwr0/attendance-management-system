const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const db = new sqlite3.Database(path.join(__dirname, '../../attendance.db'), (err) => {
  if (err) console.error(err.message);
  else console.log('Connected to SQLite database');
});

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS employees (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    employee_id TEXT UNIQUE NOT NULL,
    department TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);

  db.run(`CREATE TABLE IF NOT EXISTS attendance (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    employee_id TEXT NOT NULL,
    date DATE NOT NULL,
    status TEXT NOT NULL,
    punch_time DATETIME DEFAULT CURRENT_TIMESTAMP,
    notes TEXT,
    late_hours REAL DEFAULT 0,
    ot_hours REAL DEFAULT 0,
    FOREIGN KEY (employee_id) REFERENCES employees(employee_id),
    UNIQUE(employee_id, date)
  )`);
  
  db.run(`ALTER TABLE attendance ADD COLUMN late_hours REAL DEFAULT 0`, () => {});
  db.run(`ALTER TABLE attendance ADD COLUMN ot_hours REAL DEFAULT 0`, () => {});
  db.run(`ALTER TABLE employees ADD COLUMN photo TEXT`, () => {});
  db.run(`ALTER TABLE employees ADD COLUMN phone TEXT`, () => {});
  
  db.run(`CREATE TABLE IF NOT EXISTS holidays (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    date DATE UNIQUE NOT NULL,
    name TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`, () => {});
  db.run(`ALTER TABLE employees ADD COLUMN salary REAL`, () => {});
  db.run(`ALTER TABLE employees ADD COLUMN karchi REAL`, () => {});
  
  db.run(`CREATE TABLE IF NOT EXISTS karchi_records (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    employee_id TEXT NOT NULL,
    month TEXT NOT NULL,
    amount REAL DEFAULT 0,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (employee_id) REFERENCES employees(employee_id),
    UNIQUE(employee_id, month)
  )`, () => {});
});

module.exports = db;

const Database = require('better-sqlite3');

const db = new Database(process.env.DB_FILE || 'appointments.db');
db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS appointments (
    id               INTEGER PRIMARY KEY AUTOINCREMENT,
    patient_name     TEXT NOT NULL,
    doctor           TEXT NOT NULL,
    appointment_date TEXT NOT NULL,
    status           TEXT NOT NULL DEFAULT 'booked'
                     CHECK (status IN ('booked', 'completed', 'cancelled')),
    created_at       TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
  )
`);

module.exports = db;

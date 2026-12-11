const express = require('express');
const db = require('../db');
const { validateAppointment } = require('../validate');

const router = express.Router();

// GET /api/appointments?status=booked&doctor=Sharma
router.get('/', (req, res) => {
  const filters = [];
  const params = [];

  if (req.query.status) {
    filters.push('status = ?');
    params.push(req.query.status);
  }
  if (req.query.doctor) {
    filters.push('doctor LIKE ?');
    params.push(`%${req.query.doctor}%`);
  }

  const where = filters.length ? `WHERE ${filters.join(' AND ')}` : '';
  const rows = db
    .prepare(`SELECT * FROM appointments ${where} ORDER BY appointment_date ASC`)
    .all(...params);

  res.json(rows);
});

// GET /api/appointments/:id
router.get('/:id', (req, res) => {
  const row = db.prepare('SELECT * FROM appointments WHERE id = ?').get(req.params.id);
  if (!row) return res.status(404).json({ error: 'Appointment not found' });
  res.json(row);
});

// POST /api/appointments
router.post('/', (req, res) => {
  const errors = validateAppointment(req.body);
  if (errors.length) return res.status(400).json({ errors });

  const { patient_name, doctor, appointment_date, status = 'booked' } = req.body;
  const info = db
    .prepare(
      'INSERT INTO appointments (patient_name, doctor, appointment_date, status) VALUES (?, ?, ?, ?)'
    )
    .run(patient_name.trim(), doctor.trim(), appointment_date, status);

  const created = db.prepare('SELECT * FROM appointments WHERE id = ?').get(info.lastInsertRowid);
  res.status(201).json(created);
});

// PUT /api/appointments/:id  (send only the fields you want to change)
router.put('/:id', (req, res) => {
  const existing = db.prepare('SELECT * FROM appointments WHERE id = ?').get(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Appointment not found' });

  const errors = validateAppointment(req.body, { partial: true });
  if (errors.length) return res.status(400).json({ errors });

  const updated = { ...existing, ...req.body };
  db.prepare(
    'UPDATE appointments SET patient_name = ?, doctor = ?, appointment_date = ?, status = ? WHERE id = ?'
  ).run(
    String(updated.patient_name).trim(),
    String(updated.doctor).trim(),
    updated.appointment_date,
    updated.status,
    req.params.id
  );

  res.json(db.prepare('SELECT * FROM appointments WHERE id = ?').get(req.params.id));
});

// DELETE /api/appointments/:id
router.delete('/:id', (req, res) => {
  const info = db.prepare('DELETE FROM appointments WHERE id = ?').run(req.params.id);
  if (info.changes === 0) return res.status(404).json({ error: 'Appointment not found' });
  res.status(204).end();
});

module.exports = router;

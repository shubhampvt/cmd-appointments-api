# CMD Appointments API

A REST API built with **Node.js, Express and SQLite** for managing doctor appointments.
It is the backend companion to my Angular project **Connect My Doctor (CMD 2.0)**.

## Features
- Full CRUD for appointments (create, read, update, delete)
- Filter by `status` and `doctor` using query params
- Input validation with clear error messages (HTTP 400)
- Proper status codes (201, 204, 404, 500) and a central error handler
- CORS enabled so an Angular app can call it
- SQL schema with a `CHECK` constraint on status

## Tech Stack
Node.js, Express.js, SQLite (better-sqlite3), REST, Postman/curl

## Getting Started
```bash
npm install
npm start
```
Server runs on `http://localhost:3000`. Use `npm run dev` for auto-restart (Node 18.11+).

## API Endpoints
| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/health` | Health check |
| GET | `/api/appointments` | List appointments (`?status=booked&doctor=Sharma`) |
| GET | `/api/appointments/:id` | Get one appointment |
| POST | `/api/appointments` | Create an appointment |
| PUT | `/api/appointments/:id` | Update fields of an appointment |
| DELETE | `/api/appointments/:id` | Delete an appointment |

## Example
```bash
curl -X POST http://localhost:3000/api/appointments \
  -H "Content-Type: application/json" \
  -d '{"patient_name":"Rahul Kumar","doctor":"Dr. Sharma","appointment_date":"2026-01-15T10:30:00"}'
```

Response (201):
```json
{
  "id": 1,
  "patient_name": "Rahul Kumar",
  "doctor": "Dr. Sharma",
  "appointment_date": "2026-01-15T10:30:00",
  "status": "booked",
  "created_at": "2026-12-11 08:00:00"
}
```

## Project Structure
```
server.js              app setup, middleware, error handling
db.js                  SQLite connection and schema
validate.js            request validation
routes/appointments.js CRUD routes
```

## Author
Shubham Kumar Roy - [LinkedIn](https://www.linkedin.com/in/shubhamvst/) | [GitHub](https://github.com/shubhampvt)

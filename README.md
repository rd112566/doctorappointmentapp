# Book a Doctor — Healthcare Booking Platform

A full-stack healthcare appointment booking system that connects **patients**, **doctors**, and **administrators**. Users can browse doctors, schedule appointments, upload medical documents securely, and receive notifications.

## Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React.js, React Router, Vite, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB (Mongoose) |
| Auth | JWT + bcrypt |
| File Upload | Multer |

## Features

### Patients
- Register and login
- Browse and search doctors by specialty/location
- Book appointments with date & time slots
- Upload medical documents (PDF, images, DOC)
- View notifications for booking updates

### Doctors
- Register with professional profile
- Manage availability and consultation details
- View patient appointments
- Confirm, complete, or update appointment status

### Administrators
- Dashboard with platform statistics
- View all users and doctor profiles
- Approve doctor accounts
- Monitor all appointments

## Prerequisites

- **Node.js** v16+ ([Download](https://nodejs.org/))
- **npm** v8+
- **MongoDB** ([Download](https://www.mongodb.com/try/download/community))
- **Git** (optional, for version control)
- **VS Code** (recommended editor)
- **Postman** (optional, for API testing)
- **Chrome/Firefox** (for UI testing)

## Project Structure

```
doctor/
├── backend/          # Express REST API
│   ├── config/       # Database connection
│   ├── models/       # MongoDB schemas
│   ├── routes/       # API endpoints
│   ├── middleware/   # Auth & file upload
│   ├── uploads/      # Uploaded documents
│   ├── server.js     # Entry point
│   └── seed.js       # Demo data
├── frontend/         # React UI (Vite)
│   └── src/
│       ├── pages/    # App screens
│       ├── components/
│       └── context/  # Auth state
└── README.md
```

## Setup Instructions

### 1. Start MongoDB

Make sure MongoDB is running locally:

```bash
# Windows (if installed as service, it may already be running)
mongod

# Or use MongoDB Compass / Atlas connection string in .env
```

### 2. Backend Setup

```bash
cd backend
copy .env.example .env
npm install
npm run seed
npm run dev
```

Backend runs at: **http://localhost:5000**

### 3. Frontend Setup

Open a new terminal:

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at: **http://localhost:5173**

## Demo Accounts (after seeding)

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@bookdoctor.com | admin123 |
| Patient | patient@bookdoctor.com | patient123 |
| Doctor | sarah@bookdoctor.com | doctor123 |

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login |
| GET | `/api/auth/me` | Current user profile |
| GET | `/api/doctors` | List doctors |
| GET | `/api/doctors/:id` | Doctor details |
| POST | `/api/appointments` | Book appointment |
| GET | `/api/appointments/my` | User appointments |
| PATCH | `/api/appointments/:id/status` | Update status |
| POST | `/api/documents` | Upload document |
| GET | `/api/notifications` | Get notifications |
| GET | `/api/admin/stats` | Admin dashboard stats |

## Testing with Postman

1. Start the backend server
2. POST to `http://localhost:5000/api/auth/login` with demo credentials
3. Copy the `token` from the response
4. Add header: `Authorization: Bearer <token>`
5. Test other endpoints

## Environment Variables

Create `backend/.env` from `.env.example`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/book-a-doctor
JWT_SECRET=your-secret-key-here
CLIENT_URL=http://localhost:5173
```

## Scripts

**Backend**
- `npm run dev` — Start with nodemon
- `npm start` — Production start
- `npm run seed` — Populate demo data

**Frontend**
- `npm run dev` — Development server
- `npm run build` — Production build

## License

MIT — Free for educational and project use.

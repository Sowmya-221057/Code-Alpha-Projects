# Job Board Platform

A full-stack Job Board Platform developed as part of the CodeAlpha Backend Development Internship.

The platform allows candidates to search and apply for jobs, while employers can create job listings, manage applications, and update application statuses.

## Features

### Candidate

- Register and login
- Secure authentication using JWT
- Search and filter jobs
- View job details
- Upload resume
- Apply for jobs
- Track application status
- Receive notifications
- Mark notifications as read

### Employer

- Register as an employer
- Create job listings
- View posted jobs
- Close job listings
- Delete job listings
- View candidate applications
- Update application status
- Receive notifications

### Authentication & Security

- JWT authentication
- HTTP-only cookies
- Refresh token rotation
- Role-based authorization
- Password hashing with bcrypt
- Authentication rate limiting
- Protected routes
- Resume file validation
- Centralized error handling

## Technologies Used

### Frontend

- React
- Vite
- React Router
- Axios
- CSS

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Multer
- Express Rate Limit

## Project Structure

```text
job-board-system/
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── db/
│   │   └── utils/
│   ├── uploads/
│   ├── .env
│   ├── .gitignore
│   ├── package.json
│   └── server.js
│
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── context/
    │   ├── services/
    │   └── css/
    ├── public/
    ├── package.json
    └── vite.config.js
# Event Registration System

A full-stack Event Registration System built using React, Node.js, Express.js, and MongoDB.

The application allows users to discover and register for events, while organizers can create and manage their events and view event registrations.

---

## Features

### User Features

- User registration
- User login and logout
- Email verification
- Browse all available events
- View event details
- Register for events
- View personal registrations
- Cancel event registrations
- Forgot password
- Reset password
- Automatic access-token refresh

### Organizer Features

- Organizer registration
- Organizer login
- Email verification
- Create events
- Update events
- Delete events
- View registrations for their events
- Manage available seats

### Authentication & Security

- JWT-based authentication
- HTTP-only cookies
- Refresh-token authentication
- Role-based authorization
- Password hashing using bcrypt
- Authentication middleware
- Organizer-only authorization
- Rate limiting
- CORS configuration
- Environment variables for sensitive information

---

## Technologies Used

### Frontend

- React
- Vite
- React Router DOM
- Axios
- CSS

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Nodemailer
- express-rate-limit

---

## Project Architecture

```text
React Frontend
      ↓
    Axios
      ↓
Express REST API
      ↓
Authentication & Authorization Middleware
      ↓
Controllers
      ↓
Mongoose
      ↓
MongoDB
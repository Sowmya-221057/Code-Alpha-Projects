# 🍽️ FoodHub - Restaurant Management System

FoodHub is a full-stack Restaurant Management System developed using the MERN stack.  
The system allows customers to explore the restaurant menu, reserve tables, place food orders, and track their orders.

It also provides an admin panel where administrators can manage menu items, tables, inventory, and customer orders.

---

## 🚀 Features

### 👤 User Features

- User registration and login
- Email verification
- Secure password hashing
- JWT-based authentication
- HTTP-only cookies
- Refresh token authentication
- Logout functionality
- Forgot password
- Reset password
- Browse restaurant menu
- View menu item details
- Check table availability
- Reserve a table
- View personal reservations
- Cancel reservations
- Place food orders
- View personal orders
- Track order status

---

### 👨‍💼 Admin Features

- Secure admin registration using an admin key
- Admin authentication
- Admin dashboard
- Manage menu items
  - Add menu items
  - Edit menu items
  - Delete menu items
  - Manage availability
- Manage restaurant tables
  - Add tables
  - Edit tables
  - Delete tables
  - Manage table status
- Manage inventory
  - Add inventory items
  - Update stock quantity
  - Set minimum stock level
  - Monitor low-stock items
- Manage customer orders
  - View all orders
  - View customer details
  - View ordered items
  - Update order status

---

## 🔐 Security Features

FoodHub includes several security mechanisms:

- Password hashing using bcrypt
- JWT authentication
- HTTP-only authentication cookies
- Refresh tokens
- Protected API routes
- Admin-only authorization
- Email verification
- Password reset tokens
- Authentication rate limiting
- CORS configuration
- Environment variables for sensitive information

---

## 🛠️ Technologies Used

### Frontend

- React.js
- React Router
- Axios
- Bootstrap
- Bootstrap Icons
- CSS

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs
- Nodemailer
- Cookie Parser
- CORS
- Express Rate Limit

### Development Tools

- Visual Studio Code
- Git
- GitHub
- MongoDB

---

## 📁 Project Structure

```text
restaurant-management-system/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   ├── package.json
│   └── ...
│
├── backend/
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── middleware/
│   │   ├── utils/
│   │   └── db/
│   │
│   ├── server.js
│   ├── package.json
│   └── .env
│
└── README.md
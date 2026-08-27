# Employee Management System

A full-stack Employee Management System built using the MERN stack. The application provides separate role-based functionality for Admin and Employee users.

## Features

### Admin

- Admin Login
- Admin Dashboard
- View Employees
- Add Employee
- Edit Employee
- Delete Employee
- Search Employees by Name or Email
- Filter Employees by Department
- Filter Employees by Status
- View Departments
- Add Department
- Edit Department
- Delete Department
- Search Departments
- Filter Departments by Status
- Prevent deletion of departments that have assigned employees
- Logout

### Employee

- Employee Login
- Employee Dashboard
- View Profile
- Update Profile
- Change Password
- Logout

## Role-Based Access Control

The application uses role-based access control for Admin and Employee users.

- Admin users can access employee and department management.
- Employee users can access only their dashboard, profile, and change password pages.
- Protected frontend routes prevent unauthorized page access.
- Backend middleware protects APIs using JWT authentication and role authorization.

## Technologies Used

### Frontend

- React.js
- React Router
- Axios
- Bootstrap
- Vite

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt
- Express Validator

## Project Structure

```text
employee-management/
│
├── client/
│   └── src/
│       ├── components/
│       ├── context/
│       ├── hooks/
│       ├── layouts/
│       ├── pages/
│       ├── routes/
│       └── services/
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── validators/
│   ├── app.js
│   └── server.js
│
├── .gitignore
└── README.md
```

## Installation

Clone the repository:

```bash
git clone YOUR_REPOSITORY_URL
```

Go to the project directory:

```bash
cd employee-management
```

Install frontend dependencies:

```bash
cd client
npm install
```

Install backend dependencies:

```bash
cd ../server
npm install
```

## Environment Variables

Create a `.env` file inside the `server` folder.

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
JWT_SECRET=YOUR_JWT_SECRET
```

Do not commit the `.env` file to GitHub.

## Run the Application

Start the backend:

```bash
cd server
npm run dev
```

Start the frontend in another terminal:

```bash
cd client
npm run dev
```

Frontend:

```text
http://localhost:5173
```

Backend:

```text
http://localhost:5000
```

## Authentication

JWT authentication is used to protect private APIs.

Protected requests use:

```text
Authorization: Bearer <token>
```

## Main API Routes

### Authentication

```text
POST /api/auth/login
```

### Employees

```text
GET    /api/employees
GET    /api/employees/:id
POST   /api/employees
PUT    /api/employees/:id
DELETE /api/employees/:id
```

Employee management APIs are restricted to Admin users.

### Departments

```text
GET    /api/departments
GET    /api/departments/:id
POST   /api/departments
PUT    /api/departments/:id
DELETE /api/departments/:id
```

Department management APIs are restricted to Admin users.

### Employee Profile

```text
GET /api/profile
PUT /api/profile
PUT /api/profile/change-password
```

Profile APIs are restricted to Employee users.

### Dashboard

```text
GET /api/dashboard/admin
GET /api/dashboard/employee
```

## Validation

The application includes validation for:

- Required fields
- Email format
- Duplicate email
- Employee salary
- Department selection
- Duplicate department names
- Profile information
- Password length
- Current password verification
- Password confirmation

## Security

- JWT authentication
- Role-based authorization
- Password hashing
- Protected API routes
- Protected frontend routes
- Environment variables for sensitive configuration

## Author

Developed as an Employee Management System assessment project.

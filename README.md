# Role-Based Access System

A professional Role-Based Access Control (RBAC) backend system built using Node.js, Express.js, MongoDB, JWT Authentication, and bcrypt.

This project demonstrates secure authentication, authorization, protected APIs, role-based permissions, and REST API development.

---

# 🚀 Features

## 🔐 Authentication

* User Registration
* User Login
* JWT Token Authentication
* Password Hashing using bcrypt
* Protected Routes

---

# 👥 User Roles & Permissions

## 1️⃣ Admin

### Permissions:

* Create users
* Delete users
* Update user roles
* View all users
* Manage moderators
* Access admin dashboard

---

## 2️⃣ Moderator

### Permissions:

* View users
* Manage limited user data
* Moderate content/resources
* Access moderator dashboard
* Cannot access admin data

---

## 3️⃣ User

### Permissions:

* Access own profile
* Update personal information
* Access user dashboard

---

# 🛡️ Security Features

* JWT Authentication
* Password Hashing
* Role-Based Authorization
* Protected Routes
* Environment Variables using dotenv
* MongoDB Integration

---

# 🧰 Technologies Used

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT (jsonwebtoken)
* bcryptjs
* dotenv
* cors
* nodemon

---

# 📂 Project Structure

```bash
role-based-access-system/
│
├── config
├── controllers/
│   ├── adminController.js
│   ├── authController.js
│   ├── moderatorController.js
│   └── userController.js
│
├── middleware/
│   ├── authMiddleware.js
│   └── roleMiddleware.js
│
├── models/
│   └── User.js
│
├── routes/
│   ├── adminRoutes.js
│   ├── authRoutes.js
│   ├── moderatorRoutes.js
│   └── userRoutes.js
│
├── .env
├── .gitignore
├── package.json
├── server.js
└── README.md
```

---

# ⚙️ Installation & Setup

## 1️⃣ Clone Repository

```bash
git clone https://github.com/yourusername/role-based-access-system.git
```

---

## 2️⃣ Move Into Project Folder

```bash
cd role-based-access-system
```

---

## 3️⃣ Install Dependencies

```bash
npm install
```

---

# 🔑 Environment Variables

Create `.env` file in root directory.

Example:

```env
PORT=5000

MONGO_URI=mongodb://127.0.0.1:27017/roleSystemDB

JWT_SECRET=mysecretkey
```

---

# ▶️ Run Project

## Development Mode

```bash
npm run dev
```

---

## Production Mode

```bash
npm start
```

---

# 🌐 API Endpoints

# 🔐 Authentication APIs

## Register User

### POST

```bash
/api/auth/register
```

### Request Body

```json
{
  "name": "Khizar",
  "email": "khizar@gmail.com",
  "password": "123456",
  "role": "admin"
}
```

---

## Login User

### POST

```bash
/api/auth/login
```

### Request Body

```json
{
  "email": "khizar@gmail.com",
  "password": "123456"
}
```

### Response

```json
{
  "message": "Login Successful",
  "token": "JWT_TOKEN"
}
```

---

# 👑 Admin APIs

## Admin Dashboard

### GET

```bash
/api/admin/dashboard
```

---

## Get All Users

### GET

```bash
/api/admin/users
```

---

## Delete User

### DELETE

```bash
/api/admin/users/:id
```

---

## Update User Role

### PUT

```bash
/api/admin/users/:id
```

### Request Body

```json
{
  "role": "moderator"
}
```

---

# 🛡️ Moderator APIs

## Moderator Dashboard

### GET

```bash
/api/moderator/dashboard
```

---

## View Users

### GET

```bash
/api/moderator/users
```

---

## Moderate Content

### POST

```bash
/api/moderator/moderate
```

---

# 👤 User APIs

## User Dashboard

### GET

```bash
/api/user/dashboard
```

---

## Get Own Profile

### GET

```bash
/api/user/profile
```

---

## Update Profile

### PUT

```bash
/api/user/profile
```

### Request Body

```json
{
  "name": "Updated User"
}
```

---

# 🔐 Authorization System

This project uses:

* JWT Authentication Middleware
* Role-Based Authorization Middleware

### Examples:

✅ Admin can access admin routes

❌ User cannot access admin routes

❌ Moderator cannot access admin-only routes

✅ User can access only personal routes

---

# 🧪 API Testing

Use Postman for testing APIs.

For protected routes:

Add JWT token in headers.

Example:

```bash
Authorization : YOUR_TOKEN
```

---

# 📌 Example Workflow

## 1️⃣ Register User

* Create account using register API

## 2️⃣ Login User

* Login and receive JWT token

## 3️⃣ Access Protected Routes

* Add token in Authorization header

## 4️⃣ Role-Based Access

* Different users access different routes based on role

---

# 🧠 Learning Outcomes

Through this project, you will learn:

* REST API Development
* Backend Architecture
* JWT Authentication
* Role-Based Authorization
* MongoDB Integration
* Middleware Usage
* Password Hashing
* Secure Backend Practices

---

# 💼 Internship Project Highlights

✅ Intermediate Level Backend Project

✅ Real-World RBAC System

✅ Secure Authentication & Authorization

✅ Professional Folder Structure

✅ REST APIs

✅ Internship Portfolio Ready

---

# 👨‍💻 Author

Khizar Khan

Software Engineer

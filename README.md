# 🔐 Mini Authentication System (Security Focus)

A secure, full-stack **Authentication System** built with **JWT (JSON Web Tokens)**, featuring **user registration**, **login**, **protected routes**, and **secure token handling**.  
Designed to demonstrate strong understanding of **authentication flows**, **security best practices**, and **frontend-backend integration**.

---

## 🚀 Features

### 🧩 Backend (Node.js + Express)
- **User Registration** with `email` and `password`
- **Login** returning a signed **JWT access token**
- **Password Hashing** using **bcrypt**
- **Protected Route** accessible only with valid JWT
- **Token Verification Middleware**
- **Rate Limiting** for security against brute-force attacks *(Bonus)*

### 💻 Frontend (React + Tailwind)
- **Registration Form**
- **Login Form**
- **Protected Dashboard Page**
- **Logout Functionality**
- **Token Storage** in `localStorage` (secure handling)
- **Redirect Logic** (logged-in vs logged-out state)
- **Form Validation** *(Bonus)*
- **Password Strength Indicator** *(Bonus)*

### 🔄 Bonus Enhancements
- **Refresh Tokens** for session persistence  
- **OTP Verification Simulation** for 2FA concept

---

## 🧱 Tech Stack

| Layer | Technology |
|-------|-------------|
| **Frontend** | React, Tailwind CSS, React Router |
| **Backend** | Node.js, Express.js |
| **Database** | MongoDB (via Mongoose) |
| **Security** | bcrypt, JWT, Helmet, Rate-limiter |
| **Tools** | Postman (API testing), VS Code, npm |

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository
```bash
git clone https://github.com/SiddhantPrakash485/Authentication_System.git
cd Authentication_System

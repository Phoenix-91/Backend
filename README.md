# User Registration Backend

A clean, learner-friendly backend API for user registration and authentication using Node.js and Express.

## Features

- User registration with password hashing (bcryptjs)
- User login with JWT token generation
- Protected routes requiring authentication
- Input validation
- Clean, organized code structure

## Installation

```bash
npm install
```

## Setup

1. Create a `.env` file based on `.env.example`:
```
PORT=3000
JWT_SECRET=your_secret_key_here
```

2. Start the server:
```bash
npm start          # Production
npm run dev        # Development with nodemon
```

Server runs on `http://localhost:3000`

## API Endpoints

### Public Routes

**Register User**
```
POST /api/users/register
Body: { "name": "John", "email": "john@example.com", "password": "pass123" }
Response: { "message": "User registered successfully", "user": { "id": 1, "name": "John", ... } }
```

**Login User**
```
POST /api/users/login
Body: { "email": "john@example.com", "password": "pass123" }
Response: { "message": "Login successful", "token": "jwt_token_here", "user": { ... } }
```

### Protected Routes (Requires JWT Token)

**Get All Users**
```
GET /api/users
Headers: { "Authorization": "Bearer <jwt_token>" }
```

**Get User by ID**
```
GET /api/users/:id
Headers: { "Authorization": "Bearer <jwt_token>" }
```

## How to Test

Use Postman, cURL, or any HTTP client:

1. **Register a user:**
```bash
curl -X POST http://localhost:3000/api/users/register \
  -H "Content-Type: application/json" \
  -d '{"name":"John","email":"john@test.com","password":"password123"}'
```

2. **Login:**
```bash
curl -X POST http://localhost:3000/api/users/login \
  -H "Content-Type: application/json" \
  -d '{"email":"john@test.com","password":"password123"}'
```

3. **Get all users (use token from login):**
```bash
curl -X GET http://localhost:3000/api/users \
  -H "Authorization: Bearer <token_from_login>"
```

## File Structure

```
src/
├── model/
│   └── User.js              # User data model
├── controller/
│   └── userController.js    # Registration & login logic
├── routes/
│   └── userRoutes.js        # API endpoints
├── middleware/
│   └── auth.js              # JWT authentication
└── data.js                  # In-memory database
```

## Learning Points

- **Password Security**: Passwords are hashed with bcryptjs before storage
- **JWT Tokens**: Used for stateless authentication
- **Protected Routes**: Middleware validates tokens on protected endpoints
- **Error Handling**: Proper HTTP status codes and error messages
- **Clean Code**: Organized structure that's easy to follow

## Next Steps for Learning

1. Replace in-memory storage with MongoDB
2. Add input validation with express-validator
3. Add email verification
4. Implement refresh tokens
5. Add role-based access control (RBAC)

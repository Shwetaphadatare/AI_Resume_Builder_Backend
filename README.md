# AI Resume Builder Backend

Backend API for an AI-powered Resume Builder application built using Node.js, Express, and MongoDB.

This backend provides REST APIs for:

- Resume creation
- Personal details management
- Experience management
- Education management
- Skills management
- Projects management
- Resume theme customization
- Resume rename/delete operations

Authentication is handled on the frontend using Clerk, so this backend focuses only on resume-related APIs and database operations.

---

# Features

- Create and manage resumes
- Add personal information
- Add work experiences
- Add education details
- Add skills with ratings
- Add projects
- Update resume summary
- Set resume theme color
- Rename and delete resumes
- RESTful API architecture
- MongoDB database integration
- Structured Express controller architecture

---

# Tech Stack

- Node.js
- Express
- MongoDB
- Mongoose
- JavaScript (ES6 Modules)

---

# Project Structure

```bash id="e8v2xm"
src/
│
├── controllers/
├── models/
├── routers/
├── utils/
├── config/
├── index.js
└── app.js
```

---

# API Features

## Resume APIs

| Method | Endpoint              | Description             |
| ------ | --------------------- | ----------------------- |
| POST   | `/resume/create`      | Create new resume       |
| GET    | `/resume/:user_Id`    | Get all resumes of user |
| GET    | `/resume/details/:Id` | Get resume details      |
| DELETE | `/resume/delete/:Id`  | Delete resume           |
| PATCH  | `/resume/rename/:Id`  | Rename resume           |

---

## Personal Details

| Method | Endpoint                       |
| ------ | ------------------------------ |
| PATCH  | `/resume/personal-details/:Id` |

---

## Summary

| Method | Endpoint              |
| ------ | --------------------- |
| PATCH  | `/resume/summary/:Id` |

---

## Experience

| Method | Endpoint                 |
| ------ | ------------------------ |
| PATCH  | `/resume/experience/:Id` |

---

## Education

| Method | Endpoint                |
| ------ | ----------------------- |
| PATCH  | `/resume/education/:Id` |

---

## Skills

| Method | Endpoint             |
| ------ | -------------------- |
| PATCH  | `/resume/skills/:Id` |

---

## Projects

| Method | Endpoint               |
| ------ | ---------------------- |
| PATCH  | `/resume/projects/:Id` |

---

## Theme

| Method | Endpoint            |
| ------ | ------------------- |
| PATCH  | `/resume/theme/:Id` |

---

# Installation

## Clone Repository

```bash id="x6n4pt"
git clone <your-repository-url>
```

---

## Navigate to Project

```bash id="z2m9ka"
cd project-name
```

---

## Install Dependencies

```bash id="a7v5rc"
npm install
```

---

# Environment Variables

Create a `.env` file in the root directory:

```env id="q4t1yw"
PORT=5000
MONGO_URI=your_mongodb_connection_string
```

---

# Run Development Server

```bash id="p8w3lm"
npm run dev
```

---

# Run Production Server

```bash id="h5n2qx"
npm start
```

---

# Database Schema Includes

- Personal Details
- Summary
- Experiences
- Education
- Skills
- Projects
- Theme Customization

---

# Authentication

User authentication is managed on the frontend using Clerk.

The backend stores and manages resumes using the authenticated user's `user_Id` received from the frontend.

---

# Error Handling

The API includes:

- Request validation
- HTTP status code handling
- Error responses
- MongoDB error handling

---

# Future Improvements

- AI-generated resume summaries
- PDF export support
- Resume templates
- Resume analytics
- Authentication middleware
- File upload support
- Resume sharing links

---

# Author

Shweta Phadatare

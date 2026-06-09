# 🎵 Spotify Remix - Full Stack Music Streaming Platform

Spotify Remix is a modern full-stack music streaming application built using the MERN Stack (MongoDB, Express.js, React.js, Node.js). The platform enables users to discover songs, create playlists, and enjoy a seamless music streaming experience with secure authentication and responsive design.

---

## 🚀 Features

### User Authentication
- User Registration
- User Login
- JWT Authentication
- Protected Routes
- Secure User Sessions

### Music Management
- Browse Songs
- Search Songs
- View Song Details
- Dynamic Song Listing

### Playlist Management
- Create Playlists
- Add Songs to Playlists
- Remove Songs from Playlists
- Manage Personal Music Collections

### Responsive Design
- Mobile Friendly UI
- Tablet Support
- Desktop Optimized Experience

---

## 🛠️ Tech Stack

### Frontend
- React.js
- React Router
- JavaScript (ES6+)
- HTML5
- CSS3

### Backend
- Node.js
- Express.js

### Database
- MongoDB
- Mongoose

### Authentication
- JWT (JSON Web Tokens)
- bcrypt Password Hashing

### Tools
- Git
- GitHub
- Postman

---

## 📂 Project Structure

```text
Spotify-Remix-MERN
│
├── client
│   └── src
│
├── server
│   ├── models
│   ├── routes
│   ├── controllers
│   ├── middleware
│   └── server.js
│
└── README.md
```

---

## 🔑 Authentication Flow

1. User registers an account
2. Password is securely hashed
3. User logs in with credentials
4. JWT token is generated
5. Protected routes verify the token
6. Authorized users access application features

---

## 📡 REST API Endpoints

### Authentication

```http
POST /api/auth/register
POST /api/auth/login
```

### Songs

```http
GET /api/songs
GET /api/songs/:id
POST /api/songs
PUT /api/songs/:id
DELETE /api/songs/:id
```

### Playlists

```http
GET /api/playlists
POST /api/playlists
PUT /api/playlists/:id
DELETE /api/playlists/:id
```

---

## 🎯 Key Learnings

- Full Stack Development using MERN Stack
- REST API Development
- JWT Authentication
- Database Design with MongoDB
- Frontend and Backend Integration
- State Management in React
- Responsive UI Development

---

## 📈 Future Enhancements

- Music Streaming Support
- Audio Upload Feature
- Favorite Songs
- Recently Played Songs
- Admin Dashboard
- Recommendation System
- AI-Powered Music Suggestions

---

## 👨‍💻 Developer

**Deepthi Singareddy**

GitHub: https://github.com/Deepthi-Singareddy

LinkedIn: https://linkedin.com/in/deepthi-singareddy-b14875330

---

⭐ If you like this project, consider giving it a star on GitHub.

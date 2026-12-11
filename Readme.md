# 🎬 VidTube – Full-Stack Video Sharing Platform

**VidTube** is a full-stack video-sharing web application inspired by YouTube. It allows users to upload, watch, explore, and manage videos while interacting with other creators through likes, subscriptions, playlists, and comments.

Built using **React.js, Node.js, Express.js, and MongoDB**, VidTube demonstrates practical full-stack development, REST API integration, authentication, and cloud-based media management.

## ✨ Features

### 🔐 Authentication & User Management
- User registration and login
- JWT-based authentication using access and refresh tokens
- Secure password hashing with bcrypt
- HTTP-only cookie-based authentication
- Logout and password management
- Update account details, avatar, and cover image

### 🎥 Video Management
- Upload videos and thumbnails
- Browse published videos
- Watch video details
- Update video information
- Delete uploaded videos
- Publish and unpublish videos
- Track video views

### 👤 Channel & Dashboard
- View creator channel profiles
- Display channel videos
- Dashboard with channel statistics
- Manage uploaded videos

### ❤️ User Interactions
- Like and unlike videos
- Subscribe to channels
- Create and manage playlists
- Add and remove videos from playlists
- Comments and tweets
- Watch history

### 🔎 Additional Features
- Search videos
- Pagination and sorting
- Protected routes
- Frontend and backend API integration

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React.js, JavaScript, Tailwind CSS |
| Build Tool | Vite |
| Routing | React Router |
| API Integration | Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcrypt |
| File Upload | Multer |
| Media Storage | Cloudinary |
| Other Tools | CORS, dotenv, cookie-parser |

## 🏗️ Project Architecture

VidTube follows a client-server architecture with separate frontend and backend applications.

```text
                    VIDTUBE
                       |
          +------------+------------+
          |                         |
     FRONTEND                    BACKEND
          |                         |
       React.js                 Node.js
          |                         |
    React Router              Express.js
          |                         |
       Axios                 REST APIs
          |                         |
          +------------+------------+
                       |
                 +-----+------+
                 |            |
              MongoDB     Cloudinary
              Database   Media Storage
```

## 📁 Project Structure

```text
Youtube-fullstack/
│
├── src/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middlewares/
│   ├── utils/
│   ├── db/
│   └── index.js
│
├── public/
│   └── temp/
│
├── youtube-frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── services/
│   │   └── App.jsx
│   │
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
├── package.json
├── package-lock.json
└── Readme.md
```

*Note: Folder names inside `src/` and `youtube-frontend/src/` are representative. Adjust them if your current code uses different names.*

## ⚙️ Installation & Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account or local MongoDB
- Cloudinary account

### 1. Clone the Repository

```bash
git clone https://github.com/manishbvdu-del/Youtube-fullstack.git

cd Youtube-fullstack
```

### 2. Backend Setup

Install dependencies:

```bash
npm install
```

Create a `.env` file in the root directory and configure your MongoDB, JWT, Cloudinary, port, and CORS environment variables.

Example configuration (use the exact variable names expected by your backend):

```env
PORT=8000
DB_NAME=videotube

MONGODB_URI=your_mongodb_connection_string

CORS_ORIGIN=http://localhost:5173

ACCESS_TOKEN_SECRET=your_access_token_secret
ACCESS_TOKEN_EXPIRY=your_access_token_expiry

REFRESH_TOKEN_SECRET=your_refresh_token_secret
REFRESH_TOKEN_EXPIRY=your_refresh_token_expiry

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret
```

Start the backend development server:

```bash
npm run dev
```

### 3. Frontend Setup

Open another terminal:

```bash
cd youtube-frontend

npm install
```

Create a `.env` file inside `youtube-frontend`:

```env
VITE_API_URL=http://localhost:8000/api/v1
```

Start the frontend:

```bash
npm run dev
```

### 4. Open the Application

```text
http://localhost:5173
```

Make sure the frontend URL matches your Vite configuration and backend CORS settings.

## 🔒 Authentication Flow

VidTube uses JSON Web Tokens (JWT) for user authentication.

1. A user registers or logs into the application.
2. The backend validates the user's credentials.
3. Access and refresh tokens are generated.
4. Tokens are stored in HTTP-only cookies.
5. Protected API routes use authentication middleware.
6. The middleware verifies the access token and identifies the authenticated user.
7. The refresh-token endpoint can generate a new access token when required.

Passwords are hashed using bcrypt before being stored in MongoDB.

## ☁️ Media Upload Workflow

VidTube uses Multer and Cloudinary for media management.

1. The user selects a video or image.
2. Multer handles the incoming file.
3. The file is temporarily stored on the server.
4. Cloudinary is used for cloud media storage.
5. The media URL is saved in MongoDB.

## 📚 Key Learning Outcomes

Building VidTube helped me gain practical experience in:

- Developing RESTful APIs using Express.js
- Connecting React frontend with backend services
- Implementing JWT authentication
- Designing MongoDB schemas using Mongoose
- Handling file uploads using Multer
- Integrating Cloudinary for media storage
- Managing application state with React Context API
- Implementing protected routes
- Working with MongoDB aggregation pipelines
- Debugging frontend and backend integration issues

## 🚀 Future Improvements

- Video recommendation system
- Advanced search and filtering
- Real-time notifications
- Improved video player controls
- Enhanced mobile responsiveness
- Performance optimization

## 👨‍💻 Developer

**Manish Kumar**

B.Tech – Computer Science and Engineering

GitHub: [@manishbvdu-del](https://github.com/manishbvdu-del)

LinkedIn: [Manish Kumar](https://www.linkedin.com/in/manish-kumar-8a5b32339/)

---

⭐ If you find this project interesting, consider giving the repository a star!

**Built with ❤️ using the MERN Stack.**

# SoundHub Backend API

SoundHub Backend API is a Node.js and Express backend project for a simple music upload platform. The main idea of this project is to handle user authentication, artist-based access, and music upload APIs from the backend side.

In this project, users can register and login, and only users with the `artist` role are allowed to upload music. The API uses JWT for authentication, cookies for storing the token, MongoDB for saving users and music data, and ImageKit for storing uploaded music files.

This project is built as a practice backend project, but it follows a clean structure with routes, controllers, models, middleware, database connection, and service files.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcrypt
- cookie-parser
- multer
- ImageKit
- dotenv
- nodemon

## Features

- User registration API
- User login API
- Password hashing using bcrypt
- JWT token generation
- Token stored in cookies
- Role-based access control
- Artist-only music upload route
- Music file upload using multer
- File storage using ImageKit
- MongoDB models for users and music
- Basic error handling with try/catch blocks
- Clean backend folder structure

## API Routes

### Auth Routes

```text
POST /api/auth/register
```

Registers a new user. The user can be created as a normal user or as an artist depending on the role sent in the request body.

```text
POST /api/auth/login
```

Logs in an existing user and sends a JWT token in cookies.

### Music Routes

```text
POST /api/music/create
```

Uploads a music file. This route is protected, so only logged-in users with the `artist` role can access it.

## Project Structure

```text
soundhub-backend-api/
|-- src/
|   |-- controller/
|   |   |-- auth.controller.js
|   |   `-- music.controller.js
|   |-- db/
|   |   `-- db.js
|   |-- middleware/
|   |   |-- auth.middleware.js
|   |   `-- music.middleware.js
|   |-- models/
|   |   |-- auth.model.js
|   |   `-- music.model.js
|   |-- routes/
|   |   |-- auth.routes.js
|   |   `-- music.routes.js
|   |-- services/
|   |   `-- storage.services.js
|   `-- app.js
|-- server.js
|-- package.json
`-- README.md
```

## Installation

First install all dependencies:

```bash
npm install
```

Then create a `.env` file in the project root and add your environment variables.

```env
MONGO_URI=your_mongodb_connection_string
JWT_TOKEN=your_jwt_secret_key
IMAGEKIT_URL=your_imagekit_private_key
```

After that, start the server:

```bash
npm start
```

By default, the server runs on:

```text
http://localhost:3000
```

## How It Works

When a user registers, the password is hashed before saving it in MongoDB. After registration or login, the backend creates a JWT token and stores it inside cookies.

For music upload, the API first checks if the user has a valid token. After that, it checks the user role. If the user role is `artist`, then the music file is uploaded using multer and stored through ImageKit. The uploaded music URL is then saved in MongoDB with the music title and artist ID.

## Status Codes Used

- `201` for successful creation
- `200` for successful login
- `401` for unauthorized access or invalid login
- `403` when a user does not have permission
- `404` when a user is not found
- `409` when a user already exists
- `500` for server errors

## About This Project

I made this backend to understand how authentication, role-based authorization, file upload, and database connection work together in a real API. It is a good starting point for a bigger music platform where artists can upload tracks and users can listen to them.

The project can be improved further by adding validation, playlists, likes, comments, user profile APIs, better file metadata, and frontend integration.

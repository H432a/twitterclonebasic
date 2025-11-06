# Twitter Clone - MERN Stack

A full-stack Twitter clone built with MongoDB, Express, React, and Node.js.

## Features

- 🔐 User Authentication (Register/Login with JWT)
- ✍️ Create and view tweets (280 character limit)
- ❤️ Like and retweet functionality
- 👤 User profiles with follow/unfollow
- 🎨 Modern, Twitter-inspired dark theme UI
- 📱 Responsive design

## Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose
- **JWT** for authentication
- **bcryptjs** for password hashing

### Frontend
- **React** 18
- **React Router** for navigation
- **Axios** for API calls
- **CSS3** for styling

## Installation

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)

### Setup

1. **Clone the repository**
   ```bash
   cd twittterclone
   ```

2. **Install dependencies**
   ```bash
   npm run install-all
   ```

3. **Configure environment variables**
   
   Create a `.env` file in the `server` directory:
   ```env
   PORT=5000
   MONGO_URI=mongodb://localhost:27017/twitter-clone
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   NODE_ENV=development
   ```

4. **Start MongoDB**
   
   Make sure MongoDB is running on your system. If using MongoDB Atlas, update the `MONGO_URI` in the `.env` file.

5. **Run the application**
   
   To run both server and client concurrently:
   ```bash
   npm run dev
   ```
   
   Or run them separately:
   ```bash
   # Terminal 1 - Backend
   npm run server
   
   # Terminal 2 - Frontend
   npm run client
   ```

6. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## Project Structure

```
twittterclone/
├── server/
│   ├── models/          # MongoDB models (User, Tweet)
│   ├── routes/          # API routes (auth, tweets, users)
│   ├── middleware/      # Authentication middleware
│   ├── index.js         # Server entry point
│   └── package.json
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/  # React components
│   │   ├── pages/       # Page components
│   │   ├── context/     # React Context (Auth)
│   │   └── App.js
│   └── package.json
└── package.json
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Tweets
- `GET /api/tweets` - Get all tweets (protected)
- `POST /api/tweets` - Create a tweet (protected)
- `GET /api/tweets/:id` - Get a single tweet (protected)
- `PUT /api/tweets/:id/like` - Like/unlike a tweet (protected)
- `PUT /api/tweets/:id/retweet` - Retweet/unretweet (protected)
- `DELETE /api/tweets/:id` - Delete a tweet (protected)

### Users
- `GET /api/users/:id` - Get user profile (protected)
- `PUT /api/users/:id/follow` - Follow/unfollow user (protected)
- `GET /api/users/search/:query` - Search users (protected)

## Usage

1. **Register/Login**: Create an account or login with existing credentials
2. **Create Tweets**: Write and post tweets (max 280 characters)
3. **Interact**: Like and retweet tweets from other users
4. **Follow Users**: Visit user profiles and follow/unfollow them
5. **View Timeline**: See all tweets from users you follow and yourself

## Development

The frontend is configured to proxy API requests to `http://localhost:5000` during development. Make sure both servers are running for full functionality.

## License

ISC


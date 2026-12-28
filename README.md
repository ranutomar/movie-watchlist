# Movie Watchlist (MERN)

A full-stack Movie Watchlist web application built with MongoDB Atlas, Express, React (Vite), and Node.js. Create an account, track movies you want to watch, mark them as watched, rate them from 1 to 5 stars, and search or filter your personal collection.

## Live Demo

- **Frontend (Vercel):** https://movie-watchlist-azure.vercel.app
- **Backend API (Render):** https://movie-watchlist-csvs.onrender.com

## Features

- **Add Movies:** Add a movie with title, genre, release year, and optional poster URL (with client-side and server-side validation).
- **View & Stats:** View all movies in a responsive card grid with poster images (and fallback art) plus summary stats (total, watched, to watch, average rating).
- **Edit & Delete:** Edit movie details inline and delete movies with a two-step confirmation prompt.
- **Watched & Rating:** Toggle watched status, rate movies interactively from 1 to 5 stars, and add personal review notes.
- **Search, Filter & Sort:** Search by title, filter by genre or watched status, sort by newest/rating/title/year, or click **Surprise me** to pick a random unwatched movie.

## Tech Stack

- **Frontend (`client/`):** React 19, Vite, custom CSS (soft purple whimsical theme)
- **Backend (`server/`):** Node.js, Express, Mongoose, CORS, dotenv
- **Database:** MongoDB Atlas
- **Deployment:** Vercel (frontend) & Render (backend)

## Local Setup

### Prerequisites
- Node.js (v18+ recommended) and npm
- A free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster

### 1. Clone the repository
```bash
git clone https://github.com/ranutomar/movie-watchlist.git
cd movie-watchlist
```

### 2. Backend setup (`server/`)
```bash
cd server
npm install
cp .env.example .env
```
Edit `server/.env` and set your `MONGO_URI`. Then start the API server:
```bash
npm run dev
```
The backend runs at `http://localhost:5000`.

### 3. Frontend setup (`client/`)
Open a new terminal:
```bash
cd client
npm install
cp .env.example .env
npm run dev
```
The frontend runs at `http://localhost:5173`.

## Environment Variables

### `server/.env`
| Variable | Description | Example |
| --- | --- | --- |
| `PORT` | Port for the Express server | `5000` |
| `MONGO_URI` | MongoDB Atlas connection string | `mongodb+srv://<user>:<password>@<cluster>.mongodb.net/movie-watchlist?retryWrites=true&w=majority` |
| `CLIENT_URL` | Allowed frontend origin(s) for CORS | `http://localhost:5173` |
| `JWT_SECRET` | Secret key used to sign JWT tokens | `your_long_random_secret_key` |

### `client/.env`
| Variable | Description | Example |
| --- | --- | --- |
| `VITE_API_URL` | Base URL of the Express API (no trailing slash) | `http://localhost:5000` |

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/health` | Health check endpoint |
| `POST` | `/api/auth/signup` | Register a new user and return JWT |
| `POST` | `/api/auth/login` | Log in an existing user and return JWT |
| `GET` | `/api/auth/me` | Get current authenticated user |
| `GET` | `/api/movies` | List user's movies (supports `?q=`, `?genre=`, `?watched=`, `?sort=`) |
| `GET` | `/api/movies/surprise` | Pick a random unwatched movie for the current user |
| `POST` | `/api/movies` | Add a new movie (`title`, `genre`, `year`, `posterUrl`, `notes`) |
| `PATCH` | `/api/movies/:id` | Update user's movie fields (`title`, `genre`, `year`, `watched`, `rating`, `posterUrl`, `notes`) |
| `DELETE` | `/api/movies/:id` | Delete user's movie by ID |

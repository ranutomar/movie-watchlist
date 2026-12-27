# Movie Watchlist (MERN)

A full-stack Movie Watchlist web application built with MongoDB Atlas, Express, React (Vite), and Node.js. Track movies you want to watch, mark them as watched, rate them from 1 to 5 stars, and search or filter your collection—no login required.

## Live Demo

- **Frontend (Vercel):** https://movie-watchlist-azure.vercel.app
- **Backend API (Render):** https://movie-watchlist-csvs.onrender.com

## Features

- **Add Movies:** Add a movie with title, genre, and release year (with client-side and server-side validation).
- **View & Stats:** View all movies in a responsive card grid with summary stats (total, watched, to watch, average rating).
- **Edit & Delete:** Edit movie details inline and delete movies with a two-step confirmation prompt.
- **Watched & Rating:** Toggle watched status and rate movies interactively from 1 to 5 stars.
- **Search, Filter & Sort:** Search by title, filter by genre or watched status, and sort by newest, highest rated, title, or release year.

## Tech Stack

- **Frontend (`client/`):** React 19, Vite, custom CSS (soft purple whimsical theme)
- **Backend (`server/`):** Node.js, Express, Mongoose, CORS, dotenv
- **Database:** MongoDB Atlas
- **Deployment:** Vercel (frontend) & Render (backend)

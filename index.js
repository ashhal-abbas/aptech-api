const express = require('express');
const app = express();

// Task 3: Environment Configuration for dynamic port assignment
const PORT = process.env.PORT || 3000;

// Middleware to parse incoming JSON data
app.use(express.json());

// In-memory data store (simulating a database)
let movies = [
    { id: 1, title: "Inception", genre: "Sci-Fi" },
    { id: 2, title: "The Dark Knight", genre: "Action" }
];

// 1. GET Route: Retrieve all movies
app.get('/api/movies', (req, res) => {
    res.json(movies);
});

// 2. POST Route: Add a new movie
app.post('/api/movies', (req, res) => {
    const newMovie = {
        id: movies.length + 1,
        title: req.body.title,
        genre: req.body.genre
    };
    movies.push(newMovie);
    res.status(201).json({ message: "Movie added successfully", movie: newMovie });
});

// 3. DELETE Route: Remove a movie by ID
app.delete('/api/movies/:id', (req, res) => {
    const movieId = parseInt(req.params.id);
    movies = movies.filter(m => m.id !== movieId);
    res.json({ message: `Movie with ID ${movieId} deleted.` });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
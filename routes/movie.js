const express = require('express');
const router = express.Router();
const Movie = require('../models/movie');
const { ensureLoggedIn, ensureOwner } = require('../middleware/auth');

// Home page 
router.get('/', async (req, res) => {
    let movies = [];
    try {
        movies = await Movie.find();
    } catch (error) {
        console.error("Error fetching movies:", error);
    }
    res.render('index', { movieList: movies });
});

// Add movie form
router.get('/add', ensureLoggedIn, (req, res) => {
    res.render('add_movie', { movie: null, errors: "" });
});

// Handle add movie 
router.post('/add', ensureLoggedIn, async (req, res) => {
    try {
        const movieToAdd = new Movie({
            name: req.body.name,
            description: req.body.description,
            year: Number(req.body.year),
            genres: req.body.genres.split(',').map(g => g.trim()),
            rating: Number(req.body.rating),
            ageRating: req.body.ageRating,
            createdBy: req.session.user._id       // ✔️ Save owner
        });

        await movieToAdd.save();
        res.redirect('/movies');
    } catch (err) {
        console.log(err);
        res.render('add_movie');
    }
});

// See movie details
router.get('/details/:id', async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);
        res.render('details', { movie });
    } catch (error) {
        console.error(error);
    }
});

// Load update movie details page
router.get('/update/:id', ensureLoggedIn, async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);

        req.movie = movie;
        ensureOwner(req, res, () => {
            res.render('update_movie', { movie, errors: [] });
        });

    } catch (error) {
        console.error(error);
    }
});

// Handle update movie
router.post('/update/:id', ensureLoggedIn, async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);

        req.movie = movie;
        ensureOwner(req, res, async () => {
            await Movie.findByIdAndUpdate(
                req.params.id,
                {
                    name: req.body.name,
                    description: req.body.description,
                    year: Number(req.body.year),
                    genres: req.body.genres.split(',').map(g => g.trim()),
                    rating: Number(req.body.rating),
                    ageRating: req.body.ageRating
                }
            );
            res.redirect('/movies');
        });

    } catch (err) {
        console.log("Update error:", err);
        res.render('update_movie', { movie: req.body, errors: [{ msg: "Update failed" }] });

    }
});

// Delete movie
router.post("/delete/:id", ensureLoggedIn, async (req, res) => {
    try {
        const movie = await Movie.findById(req.params.id);

        req.movie = movie;
        ensureOwner(req, res, async () => {
            await Movie.findByIdAndDelete(req.params.id);
            res.redirect("/movies");
        });

    } catch (e) {
        console.error("Delete error:", e);
    }
});

module.exports = router;

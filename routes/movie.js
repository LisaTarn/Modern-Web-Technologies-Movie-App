const express = require('express');
const router = express.Router();
const Movie = require('../models/movie');

// Home route
router.get('/', async (req, res) => {
  let movies = [];

  try {
    console.log('Fetching all movies from database...');
    movies = await Movie.find();
  } catch (error) {
    console.error('Error fetching movies from DB:', error);
  }

  res.render('index', { movieList: movies });
});


// Add routes
router.get('/add', (req, res) => {
  res.render('add_movie', {  movie: null, errors: "" });
});

router.post('/add', async (req, res) => {
  try {

    const { name, description, year, genres, rating, ageRating } = req.body;

    // Validation
    let errors = [];

    if (!name || !name.trim()) {
      errors.push('Name is required.');
    }

    if (!description || !description.trim()) {
      errors.push('Description is required.');
    }

    const yearNum = Number(year);
    if (!year || isNaN(yearNum) || yearNum < 1800 || yearNum > new Date().getFullYear()) {
      errors.push('Enter a valid year.');
    }

    const genresArray = genres.trim() ? genres.split(',').map(g => g.trim()).filter(g => g) : [];
    if (genresArray.length === 0) {
      errors.push('At least one genre is required.');
    }

    const ratingNum = Number(rating);
    if (isNaN(ratingNum) || ratingNum < 0 || ratingNum > 10) {
      errors.push('Rating must be a number between 0 and 10.');
    }

    const validAgeRatings = [
      "G - General audiences",
      "PG - Parental guidance suggested",
      "PG-13 - Parents strongly cautioned",
      "R - Restricted (under 17 requires adult)",
      "NC-17 - No one 17 and under admitted"
    ];

    if (!validAgeRatings.includes(ageRating)) {
      errors.push('Select a valid age rating.');
    }

    // If there are validation errors, re-render the form with errors and previous input
    if (errors.length > 0) {
      return res.render('add_movie', {  movie: req.body, errors: errors, });
    }

    const movieToAdd = new Movie({
      name: req.body.name,
      description: req.body.description,
      year: Number(req.body.year),
      genres: req.body.genres.split(',').map(g => g.trim()),
      rating: Number(req.body.rating),
      ageRating: req.body.ageRating,
    });

    await movieToAdd.save();
    res.redirect('/movies');
  }
  catch (err) {
    console.log(err);
    res.render('add_movie');
  }
});

// Details route
router.get('/details/:id', async (req, res) => {
  try {
    const movieToDisplay = await Movie.findById(req.params.id);
    res.render('details', { movie: movieToDisplay });
  } catch (error) {
    console.error('Error fetching movie:', error);
  }
});

// Update routes
router.get('/update/:id', async (req, res) => {
  try {
    const movieToUpdate = await Movie.findById(req.params.id);
    res.render('update_movie', { movie: movieToUpdate });
  } catch (error) {
    console.error('Error fetching movie:', error);
  }
});

router.post('/update/:id', async (req, res) => {
  try {
    const idToUpdate = req.params.id;
    const updatedMovie = await Movie.findByIdAndUpdate(
      idToUpdate,
      {
        name: req.body.name,
        description: req.body.description,
        year: Number(req.body.year),
        genres: req.body.genres.split(',').map(g => g.trim()),
        rating: Number(req.body.rating),
        ageRating: req.body.ageRating,
      },
      { new: true }
    )
    res.redirect("/movies")
  } catch (err) {
    console.log(`Unable to update movie: ${err}`);
  }
})

// Delete route
router.post("/delete/:id", async (req, res) => {
  try {
    const idToDelete = req.params.id;
    const deletedMovie = await Movie.findByIdAndDelete(idToDelete);
    res.redirect("/movies");
  }
  catch (e) {
    console.error(`Unable to delete movie: ${err}`);
  }
})

module.exports = router;
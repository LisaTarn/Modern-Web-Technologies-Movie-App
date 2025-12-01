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
  res.render('add_movie');
});

router.post('/add', async (req, res) => {
  try {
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
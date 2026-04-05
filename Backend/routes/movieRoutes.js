const express = require('express');
const router = express.Router();
const controller = require('../controllers/movieController');

router.post('/', controller.createMovie);
router.get('/', controller.getMovies);
router.get('/:id', controller.getMovieById);
router.put('/:id', controller.updateMovie);
router.delete('/:id', controller.deleteMovie);

module.exports = router;
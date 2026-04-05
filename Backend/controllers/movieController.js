const prisma = require('../config/db');
exports.createMovie = async (req, res, next) => {
  try {
    const movie = await prisma.movie.create({ data: req.body });
    res.json(movie);
  } catch (err) {
    next(err);
  }
};
exports.getMovies = async (req, res, next) => {
  try {
    const movies = await prisma.movie.findMany();
    res.json(movies);
  } catch (err) {
    next(err);
  }
};
exports.getMovieById = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const movie = await prisma.movie.findUnique({ where: { id } });
    if (!movie) return res.status(404).json({ error: "Movie not found" });
    res.json(movie);
  } catch (err) {
    next(err);
  }
};
exports.updateMovie = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    const movie = await prisma.movie.update({
      where: { id },
      data: req.body
    });
    res.json(movie);
  } catch (err) {
    next(err);
  }
};
exports.deleteMovie = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);
    await prisma.movie.delete({ where: { id } });
    res.json({ message: "Movie deleted" });
  } catch (err) {
    next(err);
  }
};
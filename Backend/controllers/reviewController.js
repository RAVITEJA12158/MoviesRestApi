const prisma = require('../config/db');
exports.addReview = async (req, res, next) => {
    try {
        const review = await prisma.review.create({ data: req.body });
        res.json(review);
    } catch (err) {
        next(err);
    }
};
exports.getReviewsByMovie = async (req, res, next) => {
    try {
        const movieId = parseInt(req.params.id);
        const reviews = await prisma.review.findMany({
            where: { movieId },
            include: { user: true }
        });
        res.json(reviews);
    } catch (err) {
        next(err);
    }
};

exports.updateReview = async (req, res, next) => {
    try {
        const id = parseInt(req.params.id);
        const review = await prisma.review.update({
            where: { id },
            data: req.body
        });
        res.json(review);
    } catch (err) {
        next(err);
    }
};
exports.deleteReview = async (req, res, next) => {
    try {
        const id = parseInt(req.params.id);
        await prisma.review.delete({ where: { id } });
        res.json({ message: "Review deleted" });
    } catch (err) {
        next(err);
    }
};
exports.getAverageRating = async (req, res, next) => {
    try {
        const movieId = parseInt(req.params.id);
        const avg = await prisma.review.aggregate({
            where: { movieId },
            _avg: { rating: true }
        });
        res.json(avg);
    } catch (err) {
        next(err);
    }
};
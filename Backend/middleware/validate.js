exports.validateReview = (req, res, next) => {
  const { rating } = req.body;
  if (rating < 1 || rating > 5) {
    return res.status(400).json({ error: "Rating must be 1-5" });
  }
  next();
};
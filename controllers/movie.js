const { Movie } = require("../models");

const movieController = {
  async createMovie(req, res) {
    try {
      const bookId = req.params.bookId;
      const movieData = req.body;
      
      await Movie.create(movieData, bookId);
      res.redirect(`/book/${bookId}`);
    } catch (error) {
      const bookId = req.params.bookId;
      res.redirect(`/book/${bookId}?error=Could not add movie`);
    }
  },

  async deleteMovie(req, res) {
    try {
      const movieId = req.params.id;
      const bookId = req.params.bookId;
      
      await Movie.delete(movieId);
      res.redirect(`/book/${bookId}`);
    } catch (error) {
      const bookId = req.params.bookId;
      res.redirect(`/book/${bookId}?error=Could not remove movie`);
    }
  }
};

module.exports = movieController;
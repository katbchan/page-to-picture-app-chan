const db = require("../config/connection");

const Movie = {
  async create(movieData, bookId) {
    const [result] = await db.query(
      `INSERT INTO movies (title, director, year, plot, poster, imdb_id, book_id) 
      VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [movieData.title, movieData.director, movieData.year, movieData.plot, movieData.poster, movieData.imdbID, bookId]
      );
      return result;
  },

  async findByBook(bookId) {
    const [movies] = await db.query(
      `SELECT * FROM movies WHERE book_id = ? ORDER BY year DESC`,
      [bookId]
    );
    return movies;
  },

  async delete(movieId) {
    await db.query(`DELETE FROM movies WHERE id = ?`, [movieId]);
    return true;
  }
};

module.exports = Movie;
const db = require("../config/connection");

const Book = {
  async create(bookData, userId) {
    try {
      const [result] = await db.query(
        `INSERT INTO books (title, author, description, isbn, published_date, thumbnail, user_id) 
        VALUES (?, ?, ?, ?, ?, ?, ?)`,
        [bookData.title, bookData.author, bookData.description, bookData.isbn, bookData.publishedDate, bookData.thumbnail, userId]
      );
      return result;
    } catch (error) {
      throw error; 
    }
  },

  async findByUser(userId) {
    const [books] = await db.query(
      `SELECT * FROM books WHERE user_id = ? ORDER BY created_at DESC`,
      [userId]
    );
    return books;
  },

  async findById(bookId) {
    const [[book]] = await db.query(
      `SELECT * FROM books WHERE id = ?`,
      [bookId]
    );
    return book;
  },

  async delete(bookId, userId) {
    await db.query(
      `DELETE FROM books WHERE id = ? AND user_id = ?`,
      [bookId, userId]
    );
    return true;
  }
};

module.exports = Book;
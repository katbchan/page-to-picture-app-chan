const router = require("express").Router();
const controllers = require("../controllers");
const checkAuth = require("../middleware/auth");

// admin login/logout
router.post("/login", controllers.auth.login);
router.get("/logout", controllers.auth.logout);
router.post("/signup", controllers.user.create);

router.post("/books", checkAuth, controllers.book.createBook);
router.post("/books/:id/delete", checkAuth, controllers.book.deleteBook);

router.post("/books/:bookId/movies", checkAuth, controllers.movie.createMovie);
router.post("/books/:bookId/movies/:id/delete", checkAuth, controllers.movie.deleteMovie);
router.delete("/books/:bookId/movies/:id", checkAuth, controllers.movie.deleteMovie);

router.get("/search/books", controllers.search.searchBooks);
router.get("/books/:bookId/search/movies", checkAuth, controllers.search.searchMovies);

module.exports = router;

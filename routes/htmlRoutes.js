const router = require("express").Router();
const controllers = require("../controllers");
const checkAuth = require("../middleware/auth");

router.get("/", ({ session: { isLoggedIn } }, res) => {
  res.render("index", { isLoggedIn });
});

router.get("/login", async (req, res) => {
  if (req.session.isLoggedIn) return res.redirect("/");
  res.render("login", { error: req.query.error });
});

router.get("/signup", async (req, res) => {
  if (req.session.isLoggedIn) return res.redirect("/");
  res.render("signup", { error: req.query.error });
});

router.get("/private", checkAuth, ({ session: { isLoggedIn } }, res) => {
  res.render("protected", { isLoggedIn });
});

router.get("/library", checkAuth, controllers.book.showLibrary);
router.get("/book/:id", checkAuth, controllers.book.showBook);

router.get("/search/books", (req, res) => {
  res.render("book-search", { 
    books: [], 
    query: req.query.query || "",
    error: req.query.error,
    isLoggedIn: req.session.isLoggedIn || false
  });
});

router.get("/book/:bookId/search/movies", checkAuth, (req, res) => {
  res.render("movie-search", { 
    movies: [], 
    bookId: req.params.bookId,
    query: req.query.query || "",
    error: req.query.error,
    isLoggedIn: true 
  });
});

router.get("/debug-session", (req, res) => {
  res.json({
    isLoggedIn: req.session.isLoggedIn,
    user: req.session.user,
    fullSession: req.session
  });
});

module.exports = router;

const { Book, Movie } = require("../models");

const bookController = {
    async showLibrary(req, res) {
        try {
            const books = await Book.findByUser(req.session.user.id);
            res.render("library", { 
                books: books,
                isLoggedIn: true 
            });
        } catch (error) {
            res.redirect('/?error=Could not load your library');
        }
    },
    
    async showBook(req, res) {
        try {
            const bookId = req.params.id;
            const book = await Book.findById(bookId);
            if (!book) {
                return res.redirect('/library?error=Book not found');
            }
            const movies = await Movie.findByBook(bookId);
            let suggestedMovies = [];
            try {
                const apiKey = process.env.OMDB_API_KEY;
                const searchResponse = await fetch(
                    `http://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(book.title)}&type=movie`
                );
                const searchData = await searchResponse.json();
                if (searchData.Search) {
                    const moviePromises = searchData.Search.slice(0, 3).map(async (movie) => {
                        const detailResponse = await fetch(
                            `http://www.omdbapi.com/?apikey=${apiKey}&i=${movie.imdbID}`
                        );
                        const movieData = await detailResponse.json();
                        return {
                            title: movieData.Title,
                            director: movieData.Director || 'Unknown Director',
                            year: movieData.Year,
                            plot: movieData.Plot || 'No description available',
                            poster: movieData.Poster !== 'N/A' ? movieData.Poster : '/images/default-movie.jpg',
                            imdbID: movieData.imdbID
                        };
                    });
                    suggestedMovies = await Promise.all(moviePromises);
                }
            } catch (movieError) {
            }

            res.render("book-detail", { 
                book: book,
                movies: movies,
                suggestedMovies: suggestedMovies,
                isLoggedIn: true 
            });
        } catch (error) {
            res.redirect('/library?error=Could not load book details');
        }
    },

    async createBook(req, res) {
        try {
            await Book.create(req.body, req.session.user.id);
            res.redirect("/library");
        } catch (error) {
            res.redirect('/search/books?error=Could not add book to library');
        }
    },

    async deleteBook(req, res) {
        try {
            await Book.delete(req.params.id, req.session.user.id);
            res.redirect("/library");
        } catch (error) {
            res.redirect('/library?error=Could not delete book');
        }
    }
};

module.exports = bookController;


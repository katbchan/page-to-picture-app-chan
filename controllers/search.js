const searchController = {
    async searchBooks(req, res) {
        try {
            const searchQuery = req.query.query;
            if (!searchQuery) {
                return res.render("book-search", { 
                    books: [],
                    query: "",
                    isLoggedIn: true
                });
            }
            const response = await fetch(
                `https://www.googleapis.com/books/v1/volumes?q=${searchQuery}&maxResults=12`
            );
            const data = await response.json();
            let books = [];
            if (data.items) {
                books = data.items.map(book => {
                    const info = book.volumeInfo;
                    return {
                        title: info.title || 'Unknown Title',
                        author: info.authors ? info.authors.join(', ') : 'Unknown Author',
                        description: info.description || 'No description available',
                        isbn: info.industryIdentifiers ? info.industryIdentifiers[0].identifier : '',
                        publishedDate: info.publishedDate || 'Unknown',
                        thumbnail: info.imageLinks ? info.imageLinks.thumbnail : '/images/default-book.jpg'
                    };
                });
            }
            res.render("book-search", {
                books: books,
                query: searchQuery,
                isLoggedIn: true 
            });
        
        } catch (error) {
            res.render("book-search", { 
                books: [],
                query: req.query.query,
                error: "Search failed. Please try again.",
                isLoggedIn: true 
            });
        }
    },
    
    async searchMovies(req, res) {
        try {
            const searchQuery = req.query.query;
            const bookId = req.params.bookId;
            if (!searchQuery) {
                return res.render("movie-search", { 
                    movies: [],
                    query: "",
                    bookId: bookId,
                    isLoggedIn: true
                });
            }
            const apiKey = process.env.OMDB_API_KEY;
            const searchResponse = await fetch(
                `http://www.omdbapi.com/?apikey=${apiKey}&s=${searchQuery}&type=movie`
            );
            const searchData = await searchResponse.json();
            let movies = [];
            if (searchData.Search) {
                const moviePromises = searchData.Search.slice(0, 5).map(async (movie) => {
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
                movies = await Promise.all(moviePromises);
            }
            
            res.render("movie-search", { 
                movies: movies,
                query: searchQuery,
                bookId: bookId,
                isLoggedIn: true 
            });

        } catch (error) {
            res.render("movie-search", { 
                movies: [],
                query: req.query.query,
                bookId: req.params.bookId,
                error: "Movie search failed. Please try again.",
                isLoggedIn: true 
            });
        }
    }
};

module.exports = searchController;
# Page to Picture
*Books and Movie Adaptation Explorer*

## Overview

After reading more this year, I kept finding myself surprised to learn that many of the books I enjoyed had movie or TV adaptations I didn’t know about. That is the idea behind **Page to Picture**.

**Page to Picture** helps readers track the books they read and connect them to their movie adaptations. Users can search for books using the _Google Books API_, save them to their personal library, and then search for film adaptations using the _OMDb API_. Each book is linked to the related movies, creating a structured and visually organized collection of adaptations.
The application follows the _MVC architecture_, uses _Express_ and _Handlebars_, and stores data in a relational database using _MySQL (JawsDB)_. It also includes full CRUD functionality.

## Usage
1. Search for a book using the Google Books API.
2. Save a selected book to your library.
3. Open a book’s page to view details and linked movies.
4. Search for movie adaptations using the OMDb API.
5. Save movies to the book.
6. Edit or delete books and movies as needed.

## Minimum Viable Product (MVP)
### Must Have:
- MVC architecture
- Personal libraries with user authentication 
- Search for books (Google Books API)
- Save selected books to the database
- Search for related movie adaptations (OMDb API)
- Save movies linked to a specific book
- Full CRUD operations for both Books and Movies
    - View a list of saved books/movies
    - View detailed information for books/movies
    - Edit and delete books/movies
- Responsive layout for mobile, tablet, and desktop

### Nice to Have:
- Personalized look/appearance via CSS
- Favorites or notes under saved books/movies 

## ERD
![Picture ERD](./images/erdCapture.JPG)

## Wireframe
![Picture Wireframe](./images/wireframe.png)
USE mysql_project_db;

INSERT INTO users (username, password)
VALUES ("banana", "$2b$10$/1UfZvXYrToAGa5mO1IbfesmFQJ42WIlI60swCyafhzrB/2KcD1RK");

INSERT IGNORE INTO books (title, author, description, isbn, published_date, thumbnail, user_id) 
VALUES (
  "The Hobbit",
  "J.R.R. Tolkien", 
  "A reluctant hobbit adventures to win a share of a dragon's treasure",
  "9780547928227",
  "1937-09-21",
  "https://covers.openlibrary.org/b/id/8406783-M.jpg",
  1
),
(
  "Harry Potter and the Philosopher's Stone", 
  "J.K. Rowling",
  "A young wizard discovers his magical heritage",
  "9780747532743", 
  "1997-06-26",
  "https://covers.openlibrary.org/b/id/10513630-M.jpg",
  1
);

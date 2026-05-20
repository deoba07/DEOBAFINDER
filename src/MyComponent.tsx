import React, { useState, useEffect } from "react";
import { FaHeart, FaHome, FaBook, FaTrash } from "react-icons/fa";





function MyComponent() {

  type Book = {
  key: string;
  title: string;
  cover_i?: number;
  author_name?: string[];
  first_publish_year?: number;
};


type BookDetails = {
  title: string;
  description?: string | { value: string };
  first_publish_date?: string;
  subjects?: string[];
};

  const [books, setBooks] = useState<Book[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [page, setPage] = useState("home");
  

  const [favorites, setFavorites] = useState<Book[]>([]);
  const [toRead, setToRead] = useState<Book[]>([]);
  const [selectedBook, setSelectedBook] = useState<BookDetails | null>(null);

  
  //API FOR DESCRIPTION
  const fetchBookDetails = async (key?: string) => {
  if (!key) return;

  const response = await fetch(
    `https://openlibrary.org${key}.json`
  );

  const data: BookDetails = await response.json();

  setSelectedBook(data);
};





  //API FOR BOOKS
  const fetchDefaultBooks = async () => {
    try {
      const response = await fetch(
        "https://openlibrary.org/search.json?q=popular"
      );

      const data = await response.json();
      setBooks(data.docs || []);
    } catch (err) {
      setError("Failed to load books");
    }
  };


  //WHAT DISPLAYS THE BOOKS BY DEAFULT WHEN THE PAGE IS LOADED
  useEffect(() => {
    fetchDefaultBooks();
  }, []);

  
  const fetchdata = async () => {
     if (!search.trim()) {
    setError("Please enter a book name");
    return;
  }

      
    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `https://openlibrary.org/search.json?q=${search.trim()}`
      );

      if (!response.ok) {
        setError("Something went wrong");
        return;
      }

 const data = await response.json();

    if (!data.docs || data.docs.length === 0) {
      setBooks([]);
      setError("No books found. Try a different search.");
      return;
    }

    setBooks(data.docs);
  } catch (err) {
    setError("Network error. Check your connection.");
  } finally {
    setLoading(false);
  }
};

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearch(e.target.value);
  };


  const addFavorite = (book: Book) => {
    setFavorites((prev) => {
      const exists = prev.find((b) => b.key === book.key);
      if (exists) return prev;
      return [...prev, book];
    });
  };
  

   const removeFavorite = (bookToRemove: Book) => {
  setFavorites((prev) =>
    prev.filter(
      (_) => _.key !== bookToRemove.key
    )
  );
};

  
   const addToRead = (book: Book) => {
    setToRead((prev) => {
      const exists = prev.find((b) => b.key === book.key);
      if (exists) return prev;
      return [...prev, book];
    });
  };


 
  const removeToRead = (bookToRemove: Book) => {
  setToRead((prev) =>
    prev.filter(
      (_) => _.key !== bookToRemove.key
    )
  );
};

  return (
    <div>

    {/*NAVBAR*/}
      <div className="nav">
          <div className="navbar">

  <button onClick={() => setPage("home")}>
    <FaHome className="nav-icon" />
    Home
  </button>

  <button onClick={() => setPage("favorites")}>
    <FaHeart className="nav-icon" />
    Favorites
  </button>

  <button onClick={() => setPage("toread")}>
    <FaBook className="nav-icon" />
    Want To Read
  </button>

</div>

      </div>



      {/*HOME PAGE*/}
      {page === "home" && (
  <div className="home">

    <div className="search-box">
      <input
        type="text"
        value={search}
        onChange={handleInputChange}
        placeholder="Search books..."
      />

      <button onClick={fetchdata} disabled={loading}>
        {loading ? "Searching..." : "Search"}
      </button>
    </div>

          {error && <p className="error">{error}</p>}

          {/* BOOK INFO */}
          <div className="card-container">
            {books.map((book, index) => (
              <div className="card" key={book.key || index}
                 onClick={() => fetchBookDetails(book.key)}>




 

<div className="card-icons">

  <FaHeart
    onClick={() => addFavorite(book)}
    className="icon heart"
    title="Add to Favorites"
  />

  <FaBook
    onClick={() => addToRead(book)}
    className="icon book"
    title="Add to Read"
  />

</div>





                {/* IMAGE */}
                <img
                  onClick={() => fetchBookDetails(book.key)}
                  src={
                    book.cover_i
                      ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                      : "https://via.placeholder.com/150"
                  }
                  alt={book.title}
                />

                <h1>{book.title}</h1>
                <h2>{book.author_name?.[0]}</h2>
                <p>{book.first_publish_year}</p>

              </div>


            
            ))}
          </div>

        </div>
      )}






      {/* FAVORITES PAGE  */}
      {page === "favorites" && (
        <div className="card-container">
          {favorites.length === 0 ? (
            <p className="empty-message">
            <FaHeart className="empty-icon heart" />
             No favorite books yet
             </p>
          ) : (
            favorites.map((book, index) => (
              <div className="card" key={book.key || index}>

                 <img
            src={
              book.cover_i
                ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                : "https://via.placeholder.com/150"
            }
            alt={book.title}
          />
                <h1>{book.title}</h1>

               <div className="card-icons">
            <FaTrash
              onClick={() => removeFavorite(book)}
              className="icon delete"
            />
          </div>

              </div>
            ))
          )}
        </div>
      )}

      {/* TO READ  */}
      {page === "toread" && (
        <div className="card-container">
          {toRead.length === 0 ? (
            <p className="empty-message">
              <FaBook className="empty-icon book" />
              No books added yet </p>
          ) : (
            toRead.map((book, index) => (
              <div className="card" key={book.key || index}>


          <img
            src={
              book.cover_i
                ? `https://covers.openlibrary.org/b/id/${book.cover_i}-M.jpg`
                : "https://via.placeholder.com/150"
            }
            alt={book.title}
          />
                <h1>{book.title}</h1>

                <div className="card-icons">
            <FaTrash
              onClick={() => removeToRead(book)}
              className="icon delete"
              title="Delete"
            />
          </div>
              </div>
            ))
          )}
        </div>
      )}

      {selectedBook && (
  <div
    className="modal"
    onClick={() => setSelectedBook(null)}   // click outside closes
  >
    <div
      className="modal-content"
      onClick={(e) => e.stopPropagation()} // prevents closing when clicking inside
    >

      <button onClick={() => setSelectedBook(null)}>
        Close
      </button>

      <p>
        {typeof selectedBook.description === "string"
          ? selectedBook.description
          : selectedBook.description?.value}
      </p>

    </div>
  </div>
)}

    </div>
  );
}

export default MyComponent;
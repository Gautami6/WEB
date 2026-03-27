const books = [
  { title: "The Great Gatsby", genre: "Fiction", img: "https://covers.openlibrary.org/b/id/7222246-L.jpg" },
  { title: "A Brief History of Time", genre: "Science", img: "https://covers.openlibrary.org/b/id/240726-L.jpg" },
  { title: "Sapiens", genre: "History", img: "https://covers.openlibrary.org/b/id/8370226-L.jpg" },
  { title: "Educated", genre: "Non-Fiction", img: "https://covers.openlibrary.org/b/id/9251981-L.jpg" },
  { title: "1984", genre: "Fiction", img: "https://covers.openlibrary.org/b/id/7222246-L.jpg" }
];

const catalog = document.getElementById("bookCatalog");
const searchBar = document.getElementById("searchBar");
const filterGenre = document.getElementById("filterGenre");
const favoritesList = document.getElementById("favoritesList");

let favorites = [];

function displayBooks(filteredBooks) {
  catalog.innerHTML = "";
  filteredBooks.forEach(book => {
    const bookDiv = document.createElement("div");
    bookDiv.classList.add("book");
    bookDiv.innerHTML = `
      <img src="${book.img}" alt="${book.title}">
      <h3>${book.title}</h3>
      <p>${book.genre}</p>
      <button onclick="addFavorite('${book.title}')">Add to Favorites</button>
    `;
    catalog.appendChild(bookDiv);
  });
}

function addFavorite(title) {
  if (!favorites.includes(title)) {
    favorites.push(title);
    updateFavorites();
  }
}

function updateFavorites() {
  favoritesList.innerHTML = "";
  favorites.forEach(fav => {
    const li = document.createElement("li");
    li.textContent = fav;
    favoritesList.appendChild(li);
  });
}

function filterBooks() {
  const searchText = searchBar.value.toLowerCase();
  const genre = filterGenre.value;
  const filtered = books.filter(book =>
    book.title.toLowerCase().includes(searchText) &&
    (genre === "" || book.genre === genre)
  );
  displayBooks(filtered);
}

// Event listeners
searchBar.addEventListener("input", filterBooks);
filterGenre.addEventListener("change", filterBooks);

// Initial display
displayBooks(books);

class Book {
  #title;
  #author;
  #category;
  #isAvailable;

  constructor(title, author, category, isAvailable = true) {
    this.#title = title;
    this.#author = author;
    this.#category = category;
    this.#isAvailable = isAvailable;
  }

  getTitle() {
    return this.#title;
  }

  getAuthor() {
    return this.#author;
  }

  getCategory() {
    return this.#category;
  }

  getIsAvailable() {
    return this.#isAvailable;
  }

  setTitle(title) {
    this.#title = title;
  }

  setAuthor(author) {
    this.#author = author;
  }

  setCategory(category) {
    this.#category = category;
  }

  setIsAvailable(isAvailable) {
    this.#isAvailable = isAvailable;
  }

  toggleAvailability() {
    this.#isAvailable = !this.#isAvailable;
    return this.#isAvailable;
  }

  displayInfo() {
    return {
      title: this.#title,
      author: this.#author,
      category: this.#category,
      isAvailable: this.#isAvailable,
    };
  }
}

class ReferenceBook extends Book {
  #locationCode;

  constructor(title, author, category, locationCode, isAvailable = true) {
    super(title, author, category, isAvailable);
    this.#locationCode = locationCode;
  }

  getLocationCode() {
    return this.#locationCode;
  }

  setLocationCode(locationCode) {
    this.#locationCode = locationCode;
  }

  displayInfo() {
    const basicInfo = super.displayInfo();
    return {
      ...basicInfo,
      locationCode: this.#locationCode,
      isReference: true,
    };
  }
}

class Library {
  #books;

  constructor() {
    this.#books = [];
  }

  addBook(book) {
    this.#books.push(book);
  }

  removeBook(title) {
    this.#books = this.#books.filter((book) => book.getTitle() !== title);
  }

  searchBooks(query) {
    const lowerQuery = query.toLowerCase();
    return this.#books.filter(
      (book) =>
        book.getTitle().toLowerCase().includes(lowerQuery) ||
        book.getAuthor().toLowerCase().includes(lowerQuery)
    );
  }

  filterByCategory(category) {
    if (!category) return this.#books;
    return this.#books.filter((book) => book.getCategory() === category);
  }

  toggleAvailability(title) {
    const book = this.#books.find((book) => book.getTitle() === title);
    if (book) {
      book.toggleAvailability();
      return true;
    }
    return false;
  }

  getAllBooks() {
    return this.#books;
  }

  getUniqueCategories() {
    const categories = new Set();
    this.#books.forEach((book) => categories.add(book.getCategory()));
    return Array.from(categories);
  }
}

const library = new Library();

library.addBook(
  new Book("الأب الغني والأب الفقير", "روبرت كيوساكي", "تطوير الذات")
);
library.addBook(new Book("قوة العادات", "تشارلز دوهيج", "تطوير الذات"));
library.addBook(new Book("الذكاء العاطفي", "دانييل جولمان", "علم النفس"));
library.addBook(new Book("Start With Why", "Simon Sinek", "القيادة"));

library.addBook(
  new ReferenceBook("موسوعة التاريخ الحديث", "أحمد الشقيري", "مرجع", "R12-H4")
);
library.addBook(
  new ReferenceBook("معجم اللغة العربية", "مجد الدين ", "مرجع", "L8-H2")
);
library.addBook(
  new ReferenceBook(
    "موسوعة الطب الطبيعي",
    "د. عبد الباسط السيد",
    "مرجع",
    "R3-H1"
  )
);

function displayBooks(books) {
  const booksContainer = document.getElementById("booksContainer");
  booksContainer.innerHTML = "";

  if (books.length === 0) {
    booksContainer.innerHTML =
      '<p class="no-books">  !... There Is No Books To Show ...! </p>';
    return;
  }

  books.forEach((book) => {
    const bookInfo = book.displayInfo();
    // console.log(bookInfo);
    const bookCard = document.createElement("div");
    bookCard.className = "book-card";

    let locationInfo = "";
    if (bookInfo.isReference) {
      locationInfo = `<div class="book-location">  ${bookInfo.locationCode} : Location Code</div>`;
    }

    bookCard.innerHTML = `
                    <div>
                        <div class="book-title">${bookInfo.title} ${
      bookInfo.isReference
        ? '<span class="reference-indicator">reference</span>'
        : ""
    }</div>
                        <div class="book-author">Author: ${
                          bookInfo.author
                        }</div>
                        <div class="book-category">Category: ${
                          bookInfo.category
                        }</div>
                        ${locationInfo}
                        <div class="book-availability ${
                          bookInfo.isAvailable ? "available" : "unavailable"
                        }">
                            ${
                              bookInfo.isAvailable
                                ? "Available"
                                : " Unavailable"
                            }
                        </div>
                        <button class="toggle-btn" onclick="toggleBookAvailability('${bookInfo.title.replace(
                          /'/g,
                          "\\'"
                        )}')">
                            ${
                              bookInfo.isAvailable
                                ? "Take The Book"
                                : "Return The Book"
                            }
                        </button>
                    </div>
                `;

    booksContainer.appendChild(bookCard);
  });
}

function populateCategories() {
  const categories = library.getUniqueCategories();
  const categoryFilter = document.getElementById("categoryFilter");

  categories.forEach((category) => {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilter.appendChild(option);
  });
}

function searchBooks() {
  const query = document.getElementById("searchInput").value;
  const category = document.getElementById("categoryFilter").value;

  let results;

  if (query) {
    results = library.searchBooks(query);
  } else {
    results = library.getAllBooks();
  }

  if (category) {
    results = results.filter((book) => book.getCategory() === category);
  }

  displayBooks(results);
}

function toggleBookAvailability(title) {
  library.toggleAvailability(title);
  searchBooks();
}

document.addEventListener("DOMContentLoaded", () => {
  displayBooks(library.getAllBooks());
  populateCategories();

  document.getElementById("searchInput").addEventListener("input", searchBooks);
  document
    .getElementById("categoryFilter")
    .addEventListener("change", searchBooks);
});

window.toggleBookAvailability = toggleBookAvailability;

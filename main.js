import { db, booksRef } from "./firebase.js";
import { Book } from "./book.js";
import {
  onValue,
  push,
  update,
  remove,
  ref,
} from "https://www.gstatic.com/firebasejs/12.8.0/firebase-database.js";
import { filterBooks, sortBooks } from "./bookui.js";

let dbObj = {};
let filterMode = "all";
let sortMode = "added-asc";

const filterSelect = document.querySelector("#filter");
const sortSelect = document.querySelector("#sort");

filterSelect.addEventListener("change", (event) => {
  filterMode = event.target.value;
  renderBooks();
});

sortSelect.addEventListener("change", (event) => {
  sortMode = event.target.value;
  renderBooks();
});

function renderBooks() {
  const wrapper = document.querySelector("#books");
  wrapper.innerHTML = "";

  const books = [];
  for (const id in dbObj) {
    const data = dbObj[id];
    books.push(new Book(id, data.title, data.author, data.favorite));
  }

  const filteredBooks = filterBooks(books, filterMode);
  const sortedBooks = sortBooks(filteredBooks, sortMode);

  sortedBooks.forEach((book) => {
    const container = document.createElement("div");

    const h3 = document.createElement("h3");
    h3.innerText = `${book.title} by ${book.author}`;

    const favBtn = document.createElement("button");
    favBtn.innerText = book.favorite ? "★" : "☆";

    const delBtn = document.createElement("button");
    delBtn.innerText = "X";

    const bookRef = ref(db, "/books/" + book.id);

    favBtn.addEventListener("click", async () => {
      try {
        await update(bookRef, { favorite: !book.favorite });
      } catch (e) {
        console.error(e);
      }
    });

    delBtn.addEventListener("click", async () => {
      try {
        await remove(bookRef);
      } catch (e) {
        console.error(e);
      }
    });

    container.append(h3, favBtn, delBtn);
    wrapper.appendChild(container);
  });
}

function listenForBooks() {
  onValue(
    booksRef,
    (snapshot) => {
      dbObj = snapshot.val() || {};
      renderBooks();
    },
    (error) => {
      console.error("Error fetching books:", error);
    },
  );
}

function addBook(title, author) {
  const newID = push(booksRef).key;

  if (!newID) {
    console.error("Error creating new book ID");
    return;
  }

  const newRef = ref(db, "/books/" + newID);

  update(newRef, { title, author, favorite: false }, (error) => {
    if (error) {
      console.error("Error adding book:", error);
    }
  });
}

listenForBooks();
const form = document.querySelector("form");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = form.querySelector("#title").value;
  const author = form.querySelector("#author").value;
  if (title && author) addBook(title, author);
  form.reset();
});

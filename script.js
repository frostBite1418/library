// Select parent of cards
const mainContent = document.querySelector("main");

// Create an array where all the books will be stored
let myLibrary = [];

// Select record button
const form = document.getElementById("myForm");

class Book {
  constructor(author, title, numPages, readStatus) {
    this.author = author;
    this.title = title;
    this.numPages = numPages;
    this.readStatus = readStatus;
    this.id = crypto.randomUUID();
  }
}

function addBookToLibraryForm() {
  const title = document.getElementById("bookTitle").value;
  const author = document.getElementById("author").value;
  const numPages = document.getElementById("numPages").value;
  const readStatus = document.getElementById("readStatus").value;

  const newBook = new Book(author, title, numPages, readStatus);
  myLibrary.push(newBook);
}

function displayBookToLibrary() {
  myLibrary.forEach((book) => {
    // Add cards to HTML
    let mainCardContainer = document.createElement("div");
    let cardContainerOne = document.createElement("div");
    let cardContainerTwo = document.createElement("div");
    let bookTitle = document.createElement("h3");
    let author = document.createElement("div");
    let numPages = document.createElement("div");
    let readStatus = document.createElement("div");
    let readButton = document.createElement("button");
    let deleteButton = document.createElement("button");

    // Add appropriate containers and buttons with their respective classes
    mainCardContainer.classList.add("main_container");
    cardContainerOne.classList.add("container_one");
    cardContainerTwo.classList.add("container_two");
    readButton.id = "change_status";
    deleteButton.id = "delete_button";

    if (book.readStatus.toLowerCase() === "no") {
      readButton.textContent = "Have Read?";
      readStatus.textContent = `${book.readStatus}, have not yet read`;
    } else {
      readButton.textContent = "Not Yet Read?";
      readStatus.textContent = `${book.readStatus}, have read`;
    }

    // Change text content based on the objects
    bookTitle.textContent = book.title;
    author.textContent = book.author;
    numPages.textContent = `${book.numPages} Pages`;
    deleteButton.textContent = "X";

    mainContent.append(mainCardContainer);
    mainCardContainer.append(cardContainerOne);
    cardContainerOne.append(bookTitle, author);
    mainCardContainer.append(cardContainerTwo);
    cardContainerTwo.append(numPages, readStatus, readButton, deleteButton);

    // Add button event listener to switch between read and have not read
    readButton.addEventListener("click", () => {
      if (readStatus.textContent === "No, have not yet read") {
        readButton.textContent = "Not Yet Read?";
        book.readStatus = "Yes";
        readStatus.textContent = `${book.readStatus}, have read`;
      } else {
        readButton.textContent = "Have Read?";
        book.readStatus = "No";
        readStatus.textContent = `${book.readStatus}, have not yet read`;
      }
    });

    deleteButton.addEventListener("click", () => {
      const idToRemove = book.id;
      myLibrary = myLibrary.filter((book) => book.id !== idToRemove);
      while (mainCardContainer.firstChild) {
        mainCardContainer.replaceChildren();
      }
      while (mainContent.firstChild) {
        mainContent.replaceChildren();
      }
      displayBookToLibrary();
    });
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  addBookToLibraryForm();
  mainContent.replaceChildren();
  form.reset();
  displayBookToLibrary();
});

const authorInput = document.getElementById("author");
const titleInput = document.getElementById("bookTitle");
const numPagesInput = document.getElementById("numPages");

authorInput.addEventListener("invalid", (event) => {
  authorInput.setCustomValidity("I am expecting a name of an author");
});

authorInput.addEventListener("input", (event) => {
  authorInput.setCustomValidity("");

  if (!authorInput.checkValidity) {
    authorInput.setCustomValidity("I am expecting an author");
  }
});

titleInput.addEventListener("input", () => {
  titleInput.setCustomValidity("");

  if (!titleInput.checkValidity()) {
    titleInput.setCustomValidity("I am expecting a book title");
  }
});

titleInput.addEventListener("invalid", (event) => {
  titleInput.setCustomValidity("I am expecting a book title");
});

numPagesInput.addEventListener("input", (event) => {
  numPagesInput.setCustomValidity("");

  if (!numPagesInput.checkValidity()) {
    numPagesInput.setCustomValidity("I am expecting a number");
  }
});

numPagesInput.addEventListener("invalid", (event) => {
  numPagesInput.setCustomValidity("I am expecting a number");
});

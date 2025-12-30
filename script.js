// Select parent of cards
const mainContent = document.querySelector("main");

// Create an array where all the books will be stored
let myLibrary = [];

// Select record button
// const recordButton = document.getElementById("record");
const submitButton = document.getElementById("submit");

class Book {
  constructor(author, title, numPages, readStatus) {
    this.author = author;
    this.title = title;
    this.numPages = numPages;
    this.readStatus = readStatus;
    this.id = crypto.randomUUID();
  }
}

// Previous code using prompt
// function addBookToLibrary() {
//   alert(
//     "You are about to create a new book. Please answer the following questions"
//   );
//   const title = prompt("What is the title of your book?");
//   const author = prompt("Who is the author of the book?");
//   const numPages = prompt("How many pages does the book have?");
//   const readStatus = prompt("Have you finished reading the book? (Yes/No)");

//   const newBook = new Book(author, title, numPages, readStatus);
//   myLibrary.push(newBook);
// }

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

submitButton.addEventListener("click", (event) => {
  event.preventDefault();
  addBookToLibraryForm();
  mainContent.replaceChildren();
  displayBookToLibrary();
});

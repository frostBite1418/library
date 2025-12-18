// Create an array where all the books will be stored
const myLibrary = []

function Book(author, title, numPages, readStatus) {
    // Constructor will throw an error if call did not include "new"
    if (!new.target) {
        throw Error ("Use the keyword 'new' to create a book object")
    }

    this.author = author
    this.title = title
    this.numPages = numPages
    this.readStatus = readStatus
}

function addBookToLibrary() {
    alert("You are about to create a new book. Please answer the following questions")
    const title = prompt("What is the title of your book?")
    const author = prompt("Who is the author of the book?")
    const numPages = prompt("How many pages does the book have?")
    const readStatus = prompt("Have you finished reading the book?")

    const newBook = new Book(title, author, numPages, readStatus)
    myLibrary.push(newBook)
}
let myLibrary = [];

let Book = function(title,author,pages,read)
{
    this.bookId = crypto.randomUUID();
    this.title  = title;
    this.author = author;
    this.pages  = pages ;
    this.read   = read  ;
}

let addBookToTheLibrary= function(title,author,pages,read)
{
    let newBook = new Book(title,author,pages,read);
    myLibrary.push(newBook);
    drawScreen();
}
let drawScreen= function()
{
    let bookList = document.querySelector(".book-list");
    bookList.innerHTML = "";
    myLibrary.forEach((book)=>
    {
        let bookCard = createBookCard(book);
        bookList.appendChild(bookCard);
    })
}
let createBookCard = function(book)
{
    let bookElement = document.createElement("div")
    bookElement.classList.add("book");

    let titleElement = document.createElement("div");
    titleElement.classList.add("title");
    titleElement.innerText = book.title;
    bookElement.appendChild(titleElement);

    let authorElement = document.createElement("div");
    authorElement.classList.add("author");
    authorElement.innerText = book.author;
    bookElement.appendChild(authorElement);

    let pagesElement = document.createElement("div");
    pagesElement.classList.add("pages");
    pagesElement.innerText = book.pages;
    bookElement.appendChild(pagesElement);

    let readStatus = document.createElement("div");
    readStatus.classList.add("read-status");
    book.read? readStatus.innerText = "Read" : readStatus.innerText = "Not Read";
    bookElement.appendChild(readStatus);

    return bookElement;

}

let form = document.querySelector('form');
let newBookFormDialog = document.querySelector(".new-book-add");

document.querySelector(".add-btn").addEventListener('click',()=>{
    newBookFormDialog.showModal()});
document.querySelector(".close" ).addEventListener('click',(event)=> {
    event.preventDefault()
    newBookFormDialog.close();
});

form.addEventListener('submit',(event)=>
{
    event.preventDefault();
    let formData = new FormData(form);
    let dataObject = Object.fromEntries(formData.entries());
    newBookFormDialog.close();

    addBookToTheLibrary(dataObject.title,dataObject.author,dataObject.pages,dataObject.read);

})

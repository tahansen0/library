const myLibrary = [];

//constructor
function Book(title, author, pages, read) {
    this.title = title;
    this.author = author;
    this.pages = pages;
    this.read = read;
    if (this.read != "read") {
        this.read = "not read";
    }

    this.id = crypto.randomUUID();
    this.info = (`${this.title} by ${this.author}, ${this.pages} pages, ${this.read}`);
}


function addBookToLibrary(title, author, pages, read) {
    const book = new Book(title, author, pages, read);
    myLibrary.push(book);
    return book;
}

const cards = document.querySelector("#cards");
const form = document.querySelector("form");

Book.prototype.readAlr = function() {
    this.read = "read";
    this.info = (`${this.title} by ${this.author}, ${this.pages} pages, ${this.read}`);
    const switchCard = document.getElementById(this.id);
    switchCard.firstChild.data = this.info;

};


//display on page
function displayBook(title, author, pages, read) {
    const book = addBookToLibrary(title, author, pages, read);

    var newCard = document.createElement("div");
    var newButn = document.createElement("button");
    var readButn = document.createElement("button");
    
    newButn.type = "button";
    newButn.className = "removeButn";
    newButn.textContent= "remove";

    readButn.type = "button";
    readButn.className = "readButton";
    readButn.textContent= "read";
    

    newCard.id = book.id;
    newCard.className = "card";
    newCard.textContent = book.info;

    newCard.appendChild(readButn);
    newCard.appendChild(newButn);
    cards.appendChild(newCard);

    newButn.addEventListener("click",  function() {
        cards.removeChild(newCard);
        let ind = myLibrary.indexOf(book);
        return myLibrary.splice(ind, 1);
    });

    readButn.addEventListener("click",  function() {
        book.readAlr();
    });
};

const showButton = document.getElementById("showDialog");
const inputs = document.querySelectorAll("input");

showButton.addEventListener("click", () => {
  favDialog.showModal();
});

confirmBtn.addEventListener("click", (event) => {
  event.preventDefault(); // We don't want to submit this fake form
  displayBook(inputs[0].value, inputs[1].value, inputs[2].value, inputs[3].value);
  console.log(myLibrary);
  favDialog.close();
});




function readBook(bookName) {
    alert("Opening " + bookName);
}

document.getElementById("search").addEventListener("keyup", function () {

    let value = this.value.toLowerCase();

    let books = document.querySelectorAll(".book");

    books.forEach(book => {

        let title = book.querySelector("h3").textContent.toLowerCase();

        if (title.includes(value)) {
            book.style.display = "block";
        } else {
            book.style.display = "none";
        }

    });
});
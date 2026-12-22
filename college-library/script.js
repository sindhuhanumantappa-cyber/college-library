let books = [
    {
        name: "Data Structures",
        author: "Mark Allen",
        status: "Available"
    },
    {
        name: "Operating Systems",
        author: "Galvin",
        status: "Issued"
    },
    {
        name: "Java Programming",
        author: "Herbert Schildt",
        status: "Available"
    },
    {
        name: "Database Management",
        author: "Korth",
        status: "Available"
    }
];

function displayBooks(bookArray) {
    let output = "";

    bookArray.forEach(book => {
        output += `
            <div class="book">
                <h3>${book.name}</h3>
                <p>Author: ${book.author}</p>
                <p>Status: ${book.status}</p>
            </div>
        `;
    });

    document.getElementById("bookList").innerHTML = output;
}

function searchBooks() {
    let value = document.getElementById("search")
        .value.toLowerCase();

    let filtered = books.filter(book =>
        book.name.toLowerCase().includes(value)
    );

    displayBooks(filtered);
}

displayBooks(books);
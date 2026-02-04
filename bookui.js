export const filterBooks = (books, mode) => {
    if (mode === "favorites") {
        return books.filter(book => book.favorite);
    }
    return books;
};

export const sortBooks = (books, mode) => {
    const copy = [...books];

    switch (mode) {
        case "title-asc":
            return copy.sort((a, b) =>
                a.title.localeCompare(b.title, "sv")
            );

        case "title-desc":
            return copy.sort((a, b) =>
                b.title.localeCompare(a.title, "sv")
            );

        case "author-asc":
            return copy.sort((a, b) =>
                a.author.localeCompare(b.author, "sv")
            );

        case "author-desc":
            return copy.sort((a, b) =>
                b.author.localeCompare(a.author, "sv")
            );

        case "added-desc":
            return copy.reverse();

        default:
            return copy;
    }
};

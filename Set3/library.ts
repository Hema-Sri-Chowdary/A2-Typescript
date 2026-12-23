
// ==========================================
// 1. TYPES AND INTERFACES
// ==========================================

interface Member {
    id: string;
    name: string;
}

// Available book has no issuedTo property
interface AvailableBook {
    id: string;
    title: string;
    author: string;
    status: "available";
}

// Issued book must have issuedTo information
interface IssuedBook {
    id: string;
    title: string;
    author: string;
    status: "issued";
    issuedTo: Member;
}

// Discriminated union
type Book = AvailableBook | IssuedBook;


// ==========================================
// 2. RESULT TYPE FOR ERROR HANDLING
// ==========================================

type Result<T> =
    | { success: true; data: T }
    | { success: false; error: string };


// ==========================================
// 3. LIBRARY STORAGE
// ==========================================

const books: Book[] = [];


// ==========================================
// 4. TYPE GUARDS FOR JSON VALIDATION
// ==========================================

function isMember(value: unknown): value is Member {
    if (typeof value !== "object" || value === null) {
        return false;
    }

    const obj = value as Record<string, unknown>;

    return (
        typeof obj.id === "string" &&
        typeof obj.name === "string"
    );
}

function isBook(value: unknown): value is Book {
    if (typeof value !== "object" || value === null) {
        return false;
    }

    const obj = value as Record<string, unknown>;

    if (
        typeof obj.id !== "string" ||
        typeof obj.title !== "string" ||
        typeof obj.author !== "string"
    ) {
        return false;
    }

    if (obj.status === "available") {
        return !("issuedTo" in obj);
    }

    if (obj.status === "issued") {
        return isMember(obj.issuedTo);
    }

    return false;
}


// ==========================================
// 5. ADD BOOK
// ==========================================

function addBook(book: Book): Result<Book> {

    const existing = books.find(
        (b) => b.id === book.id
    );

    if (existing !== undefined) {
        return {
            success: false,
            error: `Book ID ${book.id} already exists.`
        };
    }

    books.push(book);

    return {
        success: true,
        data: book
    };
}


// ==========================================
// 6. ISSUE BOOK
// ==========================================

function issueBook(
    id: string,
    member: Member
): Result<IssuedBook> {

    const index = books.findIndex(
        (book) => book.id === id
    );

    if (index === -1) {
        return {
            success: false,
            error: `Book ID ${id} not found.`
        };
    }

    const book = books[index];

    if (book === undefined) {
        return {
            success: false,
            error: "Book could not be accessed."
        };
    }

    if (book.status === "issued") {
        return {
            success: false,
            error: `Book "${book.title}" is already issued.`
        };
    }

    const issuedBook: IssuedBook = {
        id: book.id,
        title: book.title,
        author: book.author,
        status: "issued",
        issuedTo: member
    };

    books[index] = issuedBook;

    return {
        success: true,
        data: issuedBook
    };
}


// ==========================================
// 7. RETURN BOOK
// ==========================================

function returnBook(id: string): Result<AvailableBook> {

    const index = books.findIndex(
        (book) => book.id === id
    );

    if (index === -1) {
        return {
            success: false,
            error: `Book ID ${id} not found.`
        };
    }

    const book = books[index];

    if (book === undefined) {
        return {
            success: false,
            error: "Book could not be accessed."
        };
    }

    if (book.status === "available") {
        return {
            success: false,
            error: `Book "${book.title}" is already available.`
        };
    }

    const availableBook: AvailableBook = {
        id: book.id,
        title: book.title,
        author: book.author,
        status: "available"
    };

    books[index] = availableBook;

    return {
        success: true,
        data: availableBook
    };
}


// ==========================================
// 8. SEARCH BOOK BY TITLE
// ==========================================

function searchByTitle(title: string): Book[] {

    return books.filter(
        (book) =>
            book.title.toLowerCase().includes(
                title.toLowerCase()
            )
    );
}


// ==========================================
// 9. LOAD BOOKS FROM JSON
// ==========================================

const jsonData = `
[
    {
        "id": "B101",
        "title": "JavaScript Basics",
        "author": "John",
        "status": "available"
    },
    {
        "id": "B102",
        "title": "TypeScript Guide",
        "author": "David",
        "status": "issued",
        "issuedTo": {
            "id": "M101",
            "name": "Hema"
        }
    },
    {
        "id": "B103",
        "title": "Bad Book One",
        "author": "Unknown",
        "status": "issued"
    },
    {
        "id": "B104",
        "title": "Bad Book Two",
        "author": "Unknown",
        "status": "available",
        "issuedTo": {
            "id": "M102",
            "name": "Ravi"
        }
    }
]
`;

const parsedData: unknown = JSON.parse(jsonData);

if (Array.isArray(parsedData)) {

    for (const item of parsedData) {

        if (isBook(item)) {
            const result = addBook(item);

            if (result.success) {
                console.log("Loaded book:", item.title);
            } else {
                console.log("Load error:", result.error);
            }

        } else {
            console.log("Rejected invalid book record:", item);
        }
    }
}


// ==========================================
// 10. DEMONSTRATE EVERY FUNCTION
// ==========================================

console.log("\n===== LIBRARY DEMO =====");

// Demonstrate addBook
const newBook: AvailableBook = {
    id: "B105",
    title: "Python Programming",
    author: "James",
    status: "available"
};

const addResult = addBook(newBook);

if (addResult.success) {
    console.log("Add:", addResult.data);
} else {
    console.log("Add error:", addResult.error);
}


// Demonstrate issueBook
const member: Member = {
    id: "M103",
    name: "Priya"
};

const issueResult = issueBook("B101", member);

if (issueResult.success) {
    console.log("Issue:", issueResult.data);
} else {
    console.log("Issue error:", issueResult.error);
}


// Demonstrate already issued error
const secondIssue = issueBook("B101", member);

if (!secondIssue.success) {
    console.log("Expected error:", secondIssue.error);
}


// Demonstrate returnBook
const returnResult = returnBook("B101");

if (returnResult.success) {
    console.log("Return:", returnResult.data);
} else {
    console.log("Return error:", returnResult.error);
}


// Demonstrate unknown ID error
const unknownResult = issueBook("B999", member);

if (!unknownResult.success) {
    console.log("Expected error:", unknownResult.error);
}


// Demonstrate searchByTitle
const searchResult = searchByTitle("typescript");

console.log("Search results:", searchResult);

console.log("\n===== DEMO COMPLETED =====");

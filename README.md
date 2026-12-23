# TypeScript Library Management System

## 1. Project Overview

A command-line Library Management System developed using TypeScript. This project demonstrates strict typing, interfaces, union types, generics, type guards, JSON validation and error handling.

## 2. Features

- Add new books to the library.
- Issue books to library members.
- Return issued books.
- Search books by title.
- Prevent issuing an already issued book.
- Display clear errors for unknown book IDs.
- Load books from a JSON string.
- Validate JSON records using type guards.
- Reject invalid book records.

## 3. Technologies Used

- TypeScript
- JavaScript

## 4. Types and Interfaces

**Member**
- id: string
- name: string

**Book**
- Available book: Contains book details with status `"available"`.
- Issued book: Contains book details, status `"issued"` and the member who borrowed it.

A discriminated union ensures that an issued book must have an `issuedTo` member, whereas an available book must not have this property.

## 5. Functions Implemented

| Function | Description |
|---|---|
| addBook() | Adds a new book |
| issueBook() | Issues a book to a member |
| returnBook() | Returns an issued book |
| searchByTitle() | Searches books by title |
| isBook() | Validates book objects |
| isMember() | Validates member objects |

## 6. JSON Validation

The application loads book records from a JSON string containing four records.

- Two valid records are accepted.
- Two invalid records are rejected using a type guard.

The application uses `unknown` instead of `any` to ensure type safety.

## 7. Error Handling

The application handles the following cases:

- Book ID does not exist.
- Book is already issued.
- Book is already available.
- Duplicate book ID.
- Invalid JSON book records.

Clear error messages are returned whenever an operation fails.

## 8. Project Structure

```text
Set3/
│
├── library.ts
├── tsconfig.json
├── README.md
│

```

## 9. How to Run the Project

### Prerequisites
- Node.js installed
- TypeScript installed
- VS Code or another code editor

### Step 1: Open the project folder

Open the Set3 folder in VS Code \

### Step 2: Compile TypeScript

```bash
npx tsc
```

### Step 3: Execute the program

```bash
node dist/library.js
```

## 10. TypeScript Concepts Demonstrated

- Array methods
- Strict type checking
- Error handling

## 11. Expected Demonstration

The program demonstrates:

1. Loading valid books from JSON.
2. Rejecting invalid JSON records.
3. Adding a new book.
4. Issuing a book to a member.
5. Handling an already issued book.
6. Returning an issued book.
7. Handling an unknown book ID.
8. Searching for books by title.

## 12. Conclusion

This project demonstrates how TypeScript can be used to build a type-safe Library Management System. It applies strict type checking, runtime validation and structured error handling to manage books and members efficiently.

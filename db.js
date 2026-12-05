// db.js

const authors = [
  { id: 1, name: "Bryan" },
  { id: 2, name: "Christian" },
  { id: 3, name: "Jason" },
  { id: 4, name: "Mikay" },
];

async function getAuthorByIdDb(authorId) {
  return authors.find((author) => author.id === authorId);
}

async function getAllAuthors() {
  return authors;
}

export { getAuthorByIdDb, getAllAuthors };

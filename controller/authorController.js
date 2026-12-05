import { nextTick } from "node:process";
import * as db from "../db.js";
import CustomNotFoundError from "../errors/CustomNotFoundError.js";

async function getAuthorById(req, res) {
  const { authorId } = req.params;
  const author = await db.getAuthorByIdDb(Number(authorId));

  if (!author) {
    throw new CustomNotFoundError("Author not found");
  }

  res.send(`Author Id: ${author.id} is ${author.name}`);
}

async function getAllAuthors(req, res) {
  const allAuthors = await db.getAllAuthors();
  res.send(
    `These are all the authors: ${allAuthors
      .map((author) => `${author.id}. ${author.name}`)
      .join(", ")}`,
  );
}

export { getAuthorById, getAllAuthors };

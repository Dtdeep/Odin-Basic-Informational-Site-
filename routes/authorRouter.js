import { Router } from "express";
import {
  getAuthorById,
  getAllAuthors,
} from "../controller/authorController.js";
const authorRouter = Router();

authorRouter.get("/", getAllAuthors);
authorRouter.get("/:authorId", getAuthorById);

export default authorRouter;

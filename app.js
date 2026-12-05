import express from "express";
import path from "node:path";
import authorRouter from "./routes/authorRouter.js";
import bookRouter from "./routes/bookRouter.js";
import indexRouter from "./routes/indexRouter.js";
import { error } from "node:console";

const app = express();
const PORT = process.env.PORT || 3000;
app.set("views", path.join(import.meta.dirname, "views"));
app.set("view engine", "ejs");
const assetsPath = path.join(import.meta.dirname, "public");
app.use(express.static(assetsPath));
app.use("/authors", authorRouter);
app.use("/authors/:authorId/books", bookRouter);
app.use("/books", bookRouter);
app.use("/", indexRouter);

app.get("/user{/:id}", (req, res) => {
  // GET /user/42 => req.params = { id: '42' }
  // GET /user/ => req.params = {}
  // GET /user => 404, only the parameter is optional
  console.log(req.params);
  res.send("ok");
});

app.use((error, req, res, next) => {
  console.error("There is an error my guy", error);
  if (error.statusCode) {
    res
      .status(error.statusCode)
      .sendFile(
        "/home/dumag/Odin-Projects/Odin-Basic-Informational-Site-/views/404.html",
      );
    return;
  }

  res.status(500).send(error);
});

app.listen(PORT, (error) => {
  if (error) {
    throw error;
  }
  console.log(`My first Express app - listening on port ${PORT}!`);
});

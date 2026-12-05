import { Router } from "express";

const bookRouter = Router({ mergeParams: true });

bookRouter.get("/", (req, res) => {
  res.send("All Books");
});

bookRouter.get(
  "/:bookId",
  (req, res, next) => {
    req.customProperty = "Hello My Nigger";
    if (Object.keys(req.params).length === 2) {
      console.log("nextbro");
      return next();
    }
    const { bookId } = req.params;
    res.send(`Book Id:${bookId}`);
  },
  (req, res) => {
    const { bookId, authorId } = req.params;
    res.send(
      `${req.customProperty} This is a special param! AuthorId: ${authorId}Book Id:${bookId}`,
    );
  },
);

bookRouter
  .route("/:bookId/reserve")
  .get((req, res) => {
    const { bookId } = req.params;
    res.send(`Book Id: ${bookId} is either already reserved or not yet`);
    console.log("Mikayy");
  })
  .post((req, res) => {
    const { bookId } = req.params;
    res.json(req.body);
  });

export default bookRouter;

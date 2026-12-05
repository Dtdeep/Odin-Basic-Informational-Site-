import { Router } from "express";

const links = [
  { href: "/", text: "Home" },
  { href: "/about", text: "About" },
];

const users = ["Rose", "Cake", "Biff"];

const indexRouter = Router();

indexRouter.get("/", (req, res) => {
  res.render("pages/index", { links: links, users: users });
});

indexRouter.get("/about", (req, res) => {
  res.render("pages/about", { links: links });
});

indexRouter
  .route("/contact")
  .get((req, res) => {
    res.sendFile(
      "/home/dumag/Odin-Projects/Odin-Basic-Informational-Site-/views/contact.html",
    );
  })
  .post((req, res) => {
    res.send("You added your contact");
  });

export default indexRouter;

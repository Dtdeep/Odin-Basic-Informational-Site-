// import EventEmitter from "node:events";
// import http, { Server } from "node:http";
// import fs from "node:fs/promises";

// const server = http.createServer();
// const pageEvent = new EventEmitter();

// server.on("request", (req, response) => {
//   const accessedUrl = new URL(req.url, "http://localhost:8080/");
//   console.log("evn nigga", process.env.NODE_ENV);

//   if (["/", "/about", "/contact-me"].includes(accessedUrl.pathname)) {
//     pageEvent.emit("renderPage", response, accessedUrl.pathname);
//     return;
//   }

//   fs.readFile("./404.html", { encoding: "utf8" })
//     .then((res) =>
//       response
//         .writeHead(404, "Not Found!", {
//           "Content-Length": Buffer.byteLength(res),
//           "Content-Type": "text/html",
//         })
//         .end(res),
//     )
//     .catch((error) => console.log(error));
// });

// pageEvent.on("renderPage", (response, pathName) => {
//   let fileToRead = "";
//   switch (pathName) {
//     case "/":
//       fileToRead = "index.html";
//       break;
//     case "/about":
//       fileToRead = "about.html";
//       break;
//     case "/contact-me":
//       fileToRead = "contact-me.html";
//       break;
//     default:
//       fileToRead = "404.html";
//       break;
//   }
//   fs.readFile(`./${fileToRead}`, { encoding: "utf8" })
//     .then((res) =>
//       response
//         .writeHead(200, "Index bro", {
//           "Content-Length": Buffer.byteLength(res),
//           "Content-Type": "text/html",
//         })
//         .end(res),
//     )
//     .catch((error) => console.log(error));
// });

// server.listen(8080);

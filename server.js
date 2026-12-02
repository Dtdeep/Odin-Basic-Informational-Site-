import EventEmitter from "node:events";
import http, { Server } from "node:http";
import fs from "node:fs/promises";

const server = http.createServer();
const pageEvent = new EventEmitter();

server.on("request", (req, response) => {
  const accessedUrl = new URL(req.url, "http://localhost:8080/");

  if (accessedUrl.pathname == "/") {
    console.log("hotodg");
  }
  fs.readFile("./404.html", { encoding: "utf8" })
    .then((res) =>
      response
        .writeHead(404, "Not Found!", {
          "Content-Length": Buffer.byteLength(res),
          "Content-Type": "text/html",
        })
        .end(res),
    )
    .catch((error) => console.log(error));
});

server.listen(8080);

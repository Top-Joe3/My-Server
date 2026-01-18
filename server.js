const http = require("http");
const fs = require("fs");
const path = require("path");

const server = http.createServer((req, res) => {
  let filePath = null;
  let contentType = null;
  switch (req.url) {
    case "/":
      filePath = path.join(__dirname, "index.html");
      contentType = "text/html";
      res.statusCode = 200;
      break;
    case "/about":
      filePath = path.join(__dirname, "about.html");
      contentType = "text/html";
      res.statusCode = 200;
      break;
    case "/contact-me":
      filePath = path.join(__dirname, "contact-me.html");
      contentType = "text/html";
      res.statusCode = 200;
      break;
    case "/forAll.css":
      filePath = path.join(__dirname, "forAll.css");
      contentType = "text/css";
      res.statusCode = 200;
      break;
    default:
      filePath = path.join(__dirname, "404.html");
      contentType = "text/html";
      res.statusCode = 404;
  }
  res.setHeader("Content-Type", contentType);
  fs.readFile(filePath, (err, data) => {
    if (err) {
      console.log(err);
      res.end();
    } else {
      res.write(data);
      res.end();
    }
  });
});

const PORT = process.env.PORT || 8080;
server.listen(PORT);

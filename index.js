const http = require("http");

const server = http.createServer((req, res) => {
  // Set response header (200 = OK, Content-Type = html)
  res.writeHead(200, { "Content-Type": "text/html" });
  let response = "";

  if (req.url === "/") {
    response = "<h1>main</h1>";
  } else if (req.url === "/contact-me") {
    response = "<h1>contact info</h1>";
  } else if (req.url === "/about") {
    response = "<h1>information</h1>";
  } else if (req.url === "/404") {
    response = "<h1> 404 Page not found</h1>";
  }
  // Send the body of the response
  res.end(response);
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});

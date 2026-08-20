const http = require("http");
const url = require("url");
const querystring = require("querystring");

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url);

  if (parsedUrl.pathname === "/search") {
    const query = querystring.parse(parsedUrl.query);

    const keyword = query.keyword || "";
    const page = query.page || "1";

    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8"
    });

    res.end(`
      <h1>Search</h1>
      <p>Keyword: ${keyword}</p>
      <p>Page: ${page}</p>
    `);

    return;
  }

  res.writeHead(404, {
    "Content-Type": "text/plain; charset=utf-8"
  });

  res.end("404 - Route not found");
});

server.listen(3000, () => {
  console.log("Server đang chạy tại http://localhost:3000");
  console.log(
    "Hãy mở http://localhost:3000/search?keyword=nodejs&page=1"
  );
});
const http = require("node:http");

const server = http.createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ message: "InfinityMC backend is running" }));
});

server.listen(3000, () => {
  console.log("Backend running at http://localhost:3000");
});
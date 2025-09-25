const http = require("node:http");

const server = http.createServer((req, res) => {
  res.end("request received");
});

server.listen(3000, () => {
  console.log("server started");
});

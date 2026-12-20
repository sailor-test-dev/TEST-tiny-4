import http from "node:http";

http.createServer((req, res) => res.end("TEST tiny 4")).listen(process.env.PORT || 3000);

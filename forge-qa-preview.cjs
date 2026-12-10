#!/usr/bin/env node

const http = require('node:http');

const port = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('Forge QA');
});

server.listen(port, () => {
  console.log(`Server running on port ${port}`);
});

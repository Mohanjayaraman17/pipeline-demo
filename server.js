// Chinna web server - browser la open panna message kaattum
const http = require('http');
const { greet } = require('./app');

const PORT = process.env.PORT || 3000;

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain; charset=utf-8' });
  res.end(greet('Team') + '\nVersion: 3.0 - TL approve pannadhu!\n');
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

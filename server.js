// Tiny static file server for Render Web Service. No dependencies needed.
const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = Number(process.env.PORT) || 10000;
const FILES = {
  '/': ['index.html', 'text/html; charset=utf-8'],
  '/index.html': ['index.html', 'text/html; charset=utf-8'],
  '/firebase-config.js': ['firebase-config.js', 'text/javascript; charset=utf-8']
};

http.createServer((req, res) => {
  const url = (req.url || '/').split('?')[0];
  if (url === '/healthz') { res.writeHead(200, {'Content-Type': 'text/plain'}); return res.end('ok'); }
  const hit = FILES[url];
  if (!hit || (req.method !== 'GET' && req.method !== 'HEAD')) {
    res.writeHead(404, {'Content-Type': 'text/plain; charset=utf-8'});
    return res.end('Not found');
  }
  fs.readFile(path.join(__dirname, hit[0]), (err, data) => {
    if (err) { res.writeHead(500, {'Content-Type': 'text/plain'}); return res.end('Server error'); }
    res.writeHead(200, {
      'Content-Type': hit[1],
      'Cache-Control': 'no-cache',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'strict-origin-when-cross-origin'
    });
    res.end(req.method === 'HEAD' ? undefined : data);
  });
}).listen(PORT, '0.0.0.0', () => console.log('Sales Ledger running on port ' + PORT));

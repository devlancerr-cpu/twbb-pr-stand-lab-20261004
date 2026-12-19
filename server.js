'use strict';
const http = require('node:http');
const port = Number(process.env.PORT || 3000);
const canaryPresent = Object.prototype.hasOwnProperty.call(process.env, 'TWBB_PR_GLOBAL_CANARY');
console.log(`TWBB_PR_GLOBAL_CANARY_STATE=${canaryPresent ? 'PRESENT' : 'ABSENT'}`);

http.createServer((req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  if (req.url === '/health') return res.end('ok');
  if (req.url === '/proof') return res.end(canaryPresent ? 'PRESENT' : 'ABSENT');
  res.end('TWBB owner global-variable PR control');
}).listen(port, '0.0.0.0');

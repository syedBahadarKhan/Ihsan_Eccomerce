const http = require('http');
const { spawn } = require('child_process');
const path = require('path');

const serverProc = spawn('node', ['dist/server.js'], {
  cwd: path.resolve(__dirname, '../backend'),
  stdio: 'pipe',
  env: { ...process.env, PORT: '5002', NODE_ENV: 'development' }
});

serverProc.stdout.on('data', (d) => process.stdout.write('[PROC STDOUT] ' + d));
serverProc.stderr.on('data', (d) => process.stderr.write('[PROC STDERR] ' + d));

setTimeout(() => {
  http.get('http://127.0.0.1:5002/api/v1/health', (res) => {
    let raw = '';
    res.on('data', (chunk) => { raw += chunk; });
    res.on('end', () => {
      console.log('HTTP GET /api/v1/health -> Status:', res.statusCode);
      console.log('Response Body:', raw);
      serverProc.kill();
      process.exit(0);
    });
  }).on('error', (err) => {
    console.error('Request failed:', err.message);
    serverProc.kill();
    process.exit(1);
  });
}, 2500);

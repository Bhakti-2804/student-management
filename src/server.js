const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const { URL } = require('node:url');
const { addStudent, removeStudent } = require('./students');

const PORT = Number(process.env.PORT) || 3000;
const htmlPath = path.join(__dirname, '..', 'public', 'index.html');

let students = [
  { id: 1, name: 'Aarav Shah', rollNo: '101', course: 'MCA' },
  { id: 2, name: 'Diya Patel', rollNo: '102', course: 'MCA' }
];

function sendJson(res, statusCode, data) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(data));
}

function readRequestBody(req) {
  return new Promise((resolve, reject) => {
    let body = '';
    req.on('data', (chunk) => { body += chunk; });
    req.on('end', () => {
      try {
        resolve(body ? JSON.parse(body) : {});
      } catch (error) {
        reject(error);
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  const requestUrl = new URL(req.url, `http://${req.headers.host || 'localhost'}`);

  if (req.method === 'GET' && requestUrl.pathname === '/') {
    fs.readFile(htmlPath, (error, content) => {
      if (error) {
        res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Unable to load the application page.');
        return;
      }
      res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(content);
    });
    return;
  }

  if (req.method === 'GET' && requestUrl.pathname === '/api/students') {
    sendJson(res, 200, students);
    return;
  }

  if (req.method === 'POST' && requestUrl.pathname === '/api/students') {
    try {
      const body = await readRequestBody(req);
      students = addStudent(students, body);
      sendJson(res, 201, students[students.length - 1]);
    } catch (error) {
      sendJson(res, 400, { message: error.message || 'Invalid request body.' });
    }
    return;
  }

  const deleteMatch = requestUrl.pathname.match(/^\/api\/students\/(\d+)$/);
  if (req.method === 'DELETE' && deleteMatch) {
    const previousCount = students.length;
    students = removeStudent(students, deleteMatch[1]);
    if (students.length === previousCount) {
      sendJson(res, 404, { message: 'Student not found.' });
      return;
    }
    sendJson(res, 200, { message: 'Student deleted successfully.' });
    return;
  }

  sendJson(res, 404, { message: 'Route not found.' });
});

if (require.main === module) {
  server.listen(PORT, () => {
    console.log(`Student Management app running at http://localhost:${PORT}`);
  });
}

module.exports = server;

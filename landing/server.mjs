import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { randomBytes } from 'node:crypto';

const siteRoot = path.dirname(fileURLToPath(import.meta.url));
const port = Number(process.env.PORT) || 3003;
const host = '127.0.0.1';

// Database files
const dbDir = path.join(siteRoot, 'database');
const usersDb = path.join(dbDir, 'users.json');
const filesDb = path.join(dbDir, 'files.json');
const uploadsDir = path.join(siteRoot, 'uploads');

// Ensure directories exist
if (!fs.existsSync(dbDir)) fs.mkdirSync(dbDir, { recursive: true });
if (!fs.existsSync(uploadsDir)) fs.mkdirSync(uploadsDir, { recursive: true });

// Load or initialize databases
let usersData = {};
let filesData = {};

function loadDatabases() {
  try {
    if (fs.existsSync(usersDb)) {
      usersData = JSON.parse(fs.readFileSync(usersDb, 'utf8'));
    }
  } catch (e) {
    usersData = {};
  }
  
  try {
    if (fs.existsSync(filesDb)) {
      filesData = JSON.parse(fs.readFileSync(filesDb, 'utf8'));
    }
  } catch (e) {
    filesData = {};
  }
}

function saveUsersDb() {
  fs.writeFileSync(usersDb, JSON.stringify(usersData, null, 2));
}

function saveFilesDb() {
  fs.writeFileSync(filesDb, JSON.stringify(filesData, null, 2));
}

function parseBody(body) {
  try {
    return JSON.parse(body);
  } catch {
    return {};
  }
}

function parseFormData(contentType, body) {
  if (contentType.includes('application/x-www-form-urlencoded')) {
    const params = new URLSearchParams(body);
    const result = {};
    for (const [key, value] of params) {
      result[key] = value;
    }
    return result;
  }
  return {};
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.pdf': 'application/pdf',
};

function resolveFile(urlPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(urlPath.split('?')[0]);
  } catch {
    return null;
  }

  const relativePath = decoded === '/' ? 'index.html' : decoded.replace(/^\/+/, '');
  const candidates = [relativePath];
  if (!path.extname(relativePath)) {
    candidates.push(`${relativePath}.html`);
  }

  for (const rel of candidates) {
    const candidate = path.resolve(siteRoot, rel);
    if (candidate.startsWith(siteRoot + path.sep) && fs.existsSync(candidate) && fs.statSync(candidate).isFile()) {
      return candidate;
    }
  }
  return null;
}

const server = http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.writeHead(200);
    res.end();
    return;
  }

  // API: Signup
  if (req.url === '/api/signup' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk.toString());
    req.on('end', () => {
      const data = parseBody(body);
      try {
        if (Object.values(usersData).some(u => u.email === data.email)) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message: 'Email already registered' }));
          return;
        }
        if (Object.values(usersData).some(u => u.phone === data.phone)) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message: 'Phone already registered' }));
          return;
        }

        const userId = Date.now().toString();
        const userData = {
          id: userId,
          firstName: data.firstName,
          lastName: data.lastName,
          age: data.age,
          height: data.height,
          weight: data.weight,
          bloodGroup: data.bloodGroup,
          location: data.location,
          locationMethod: data.locationMethod,
          hospitalName: data.hospitalName,
          weeksOfPregnancy: data.weeksOfPregnancy,
          email: data.email,
          phone: data.phone,
          password: data.password,
          createdAt: new Date().toISOString()
        };
        usersData[userId] = userData;
        saveUsersDb();

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, message: 'Registration successful', userId }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: err.message }));
      }
    });
    return;
  }

  // API: Login
  if (req.url === '/api/login' && req.method === 'POST') {
    let body = '';
    req.on('data', chunk => body += chunk.toString());
    req.on('end', () => {
      const data = parseBody(body);
      try {
        const user = Object.values(usersData).find(u => 
          (u.email === data.emailOrPhone || u.phone === data.emailOrPhone) && u.password === data.password
        );

        if (user) {
          res.writeHead(200, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: true, userId: user.id, email: user.email }));
        } else {
          res.writeHead(401, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ success: false, message: 'Invalid credentials' }));
        }
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: err.message }));
      }
    });
    return;
  }

  // API: Get Profile
  if (req.url.startsWith('/api/profile/')) {
    const userId = req.url.split('/')[3];
    try {
      const user = usersData[userId];
      if (user) {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        const userData = { ...user };
        delete userData.password;
        res.end(JSON.stringify(userData));
      } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'User not found' }));
      }
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: err.message }));
    }
    return;
  }

  // API: Upload file/document
  if (req.url.startsWith('/api/upload/') && req.method === 'POST') {
    const userId = req.url.split('/')[3];
    const fileType = req.url.split('/')[4]; // 'document', 'report', 'image'

    let totalSize = 0;
    const chunks = [];

    req.on('data', chunk => {
      totalSize += chunk.length;
      if (totalSize > 50 * 1024 * 1024) { // 50MB limit
        res.writeHead(413, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: 'File too large' }));
        return;
      }
      chunks.push(chunk);
    });

    req.on('end', () => {
      try {
        const filename = req.headers['x-filename'] || `file-${Date.now()}`;
        const fileId = randomBytes(16).toString('hex');
        const userUploadDir = path.join(uploadsDir, userId, fileType);

        if (!fs.existsSync(userUploadDir)) {
          fs.mkdirSync(userUploadDir, { recursive: true });
        }

        const filepath = path.join(userUploadDir, fileId + path.extname(filename));
        fs.writeFileSync(filepath, Buffer.concat(chunks));

        const fileRecord = {
          id: fileId,
          userId: userId,
          type: fileType,
          filename: filename,
          size: totalSize,
          uploadedAt: new Date().toISOString(),
          path: filepath
        };

        if (!filesData[userId]) filesData[userId] = [];
        filesData[userId].push(fileRecord);
        saveFilesDb();

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, fileId: fileId, filename: filename }));
      } catch (err) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: false, message: err.message }));
      }
    });
    return;
  }

  // API: Get user files
  if (req.url.startsWith('/api/files/')) {
    const userId = req.url.split('/')[3];
    try {
      const userFiles = filesData[userId] || [];
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ files: userFiles }));
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: err.message }));
    }
    return;
  }

  // API: Download file
  if (req.url.startsWith('/api/download/')) {
    const parts = req.url.split('/');
    const userId = parts[3];
    const fileId = parts[4];

    try {
      const userFiles = filesData[userId] || [];
      const file = userFiles.find(f => f.id === fileId);

      if (file && fs.existsSync(file.path)) {
        const fileContent = fs.readFileSync(file.path);
        const ext = path.extname(file.filename);
        const mimeType = MIME_TYPES[ext] || 'application/octet-stream';

        res.writeHead(200, {
          'Content-Type': mimeType,
          'Content-Disposition': `attachment; filename="${file.filename}"`
        });
        res.end(fileContent);
      } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'File not found' }));
      }
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: err.message }));
    }
    return;
  }

  // API: Delete file
  if (req.url.startsWith('/api/delete/') && req.method === 'DELETE') {
    const parts = req.url.split('/');
    const userId = parts[3];
    const fileId = parts[4];

    try {
      if (!filesData[userId]) {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'No files for user' }));
        return;
      }

      const fileIndex = filesData[userId].findIndex(f => f.id === fileId);
      if (fileIndex !== -1) {
        const file = filesData[userId][fileIndex];
        if (fs.existsSync(file.path)) {
          fs.unlinkSync(file.path);
        }
        filesData[userId].splice(fileIndex, 1);
        saveFilesDb();

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ success: true, message: 'File deleted' }));
      } else {
        res.writeHead(404, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'File not found' }));
      }
    } catch (err) {
      res.writeHead(400, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify({ error: err.message }));
    }
    return;
  }

  // Static files
  const filePath = resolveFile(req.url || '/');

  if (!filePath) {
    const notFoundPage = path.join(siteRoot, '404.html');
    if (fs.existsSync(notFoundPage)) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      fs.createReadStream(notFoundPage).pipe(res);
      return;
    }
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('Not Found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': contentType });
  fs.createReadStream(filePath).pipe(res);
});

loadDatabases();

server.listen(port, host, () => {
  console.log(`Serving landing at http://${host}:${port}/`);
  console.log(`Users database: ${usersDb}`);
  console.log(`Files database: ${filesDb}`);
  console.log(`Uploads directory: ${uploadsDir}`);
});

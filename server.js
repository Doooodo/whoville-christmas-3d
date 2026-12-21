import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const bundleCache = new Map();

function buildModelBundle(htmlFilename) {
  const htmlPath = path.join(__dirname, htmlFilename);
  const html = fs.readFileSync(htmlPath, 'utf8');
  const rawNames = [...new Set([...html.matchAll(/['"]([^'"`\s]+\.glb)['"]/gi)].map((m) => m[1]))];
  const entries = [];
  const seenKeys = new Set();

  for (const name of rawNames) {
    const clean = name.replace(/^\.?\//, '');
    const candidates = clean.startsWith('models/')
      ? [clean]
      : [path.posix.join('models', clean), path.posix.join('models/fantasy-town', clean)];

    for (const rel of candidates) {
      const key = './' + rel;
      if (seenKeys.has(key)) continue;
      const abs = path.join(__dirname, rel);
      if (fs.existsSync(abs) && fs.statSync(abs).isFile()) {
        seenKeys.add(key);
        entries.push({ keyBuf: Buffer.from(key, 'utf8'), dataBuf: fs.readFileSync(abs) });
      }
    }
  }

  let totalBytes = 4;
  for (const e of entries) {
    totalBytes += 2 + e.keyBuf.length + 4 + e.dataBuf.length;
  }

  const out = Buffer.allocUnsafe(totalBytes);
  let offset = 0;
  out.writeUInt32LE(entries.length, offset);
  offset += 4;
  for (const e of entries) {
    out.writeUInt16LE(e.keyBuf.length, offset);
    offset += 2;
    e.keyBuf.copy(out, offset);
    offset += e.keyBuf.length;
    out.writeUInt32LE(e.dataBuf.length, offset);
    offset += 4;
    e.dataBuf.copy(out, offset);
    offset += e.dataBuf.length;
  }
  return out;
}

function getModelBundle(setName) {
  const htmlFilename = setName === 'stealth'
    ? 'stealth.html'
    : (setName === 'dodge' ? 'dodge.html' : (setName === 'stack' ? 'stack.html' : 'index.html'));
  if (!bundleCache.has(htmlFilename)) {
    bundleCache.set(htmlFilename, buildModelBundle(htmlFilename));
  }
  return bundleCache.get(htmlFilename);
}

app.use(
  '/models',
  express.static(path.join(__dirname, 'models'), {
    maxAge: '7d',
    immutable: true,
    setHeaders(res, filePath) {
      if (filePath.endsWith('.glb')) {
        res.setHeader('Content-Type', 'model/gltf-binary');
      }
    },
  })
);

app.use(
  '/audio',
  express.static(path.join(__dirname, 'audio'), {
    maxAge: '7d',
  })
);

app.get('/api/models-bundle', (req, res) => {
  const setName = req.query.set === 'stealth'
    ? 'stealth'
    : (req.query.set === 'dodge' ? 'dodge' : (req.query.set === 'stack' ? 'stack' : 'plaza'));
  try {
    const buf = getModelBundle(setName);
    res.setHeader('Content-Type', 'application/octet-stream');
    res.setHeader('Cache-Control', 'public, max-age=86400');
    res.send(buf);
  } catch (err) {
    console.error('[bundle] Failed to build model bundle:', err);
    res.status(500).end();
  }
});

app.get('/firebase-applet-config.json', (_req, res) => {
  res.setHeader('Cache-Control', 'public, max-age=300');
  res.sendFile(path.join(__dirname, 'firebase-applet-config.json'));
});

app.get(['/', '/index.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.get(['/stealth', '/stealth.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'stealth.html'));
});

app.get(['/dodge', '/dodge.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'dodge.html'));
});

app.get(['/stack', '/stack.html'], (_req, res) => {
  res.sendFile(path.join(__dirname, 'stack.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});


// Serveur de production du frontend (utilisé sur Railway).
// - Sert le build Vite (dossier dist/)
// - Relaie /api et /uploads vers le backend, comme le proxy Vite en local.
import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createProxyMiddleware } from 'http-proxy-middleware';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;
const BACKEND_URL = (process.env.BACKEND_URL || 'http://localhost:4000').replace(/\/$/, '');

const app = express();
app.disable('x-powered-by');

app.use(
  createProxyMiddleware({
    target: BACKEND_URL,
    changeOrigin: true,
    xfwd: true,
    pathFilter: ['/api', '/uploads'],
  })
);

const dist = path.join(__dirname, 'dist');
app.use(express.static(dist, { index: false, maxAge: '1h' }));

// SPA : toutes les autres routes renvoient index.html (React Router)
app.get('*', (req, res) => res.sendFile(path.join(dist, 'index.html')));

app.listen(PORT, () => {
  console.log(`✔ Frontend Sugu sur le port ${PORT} (backend : ${BACKEND_URL})`);
});

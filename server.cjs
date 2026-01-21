const fs = require('fs');
const https = require('https');
const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

// Middleware
app.use(cors());
app.use(express.static(path.join(__dirname, 'client'))); // HTML, JS, CSS dosyaların buradaysa

// Basit test endpoint
app.get('/api/hello', (req, res) => {
  res.json({ message: 'Merhaba! Server çalışıyor ✅' });
});

// SSL sertifikaları
const options = {
  key: fs.readFileSync(path.join(__dirname, 'certs', 'key.pem')),
  cert: fs.readFileSync(path.join(__dirname, 'certs', 'cert.pem')),
};

// Port ayarı (default 5001)
const port = process.env.PORT || 5001;

// HTTPS server başlat
https.createServer(options, app).listen(port, '0.0.0.0', () => {
  console.log(`HTTPS server running on https://0.0.0.0:${port}`);
});

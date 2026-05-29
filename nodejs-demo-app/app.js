const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.send(`
    <html>
      <head><title>NodeJS Demo App</title></head>
      <body>
        <h1>🚀 Hello from Node.js Demo App!</h1>
        <p>CI/CD Pipeline with GitHub Actions + Docker</p>
        <p>Version: 1.0.0</p>
      </body>
    </html>
  `);
});

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok', timestamp: new Date().toISOString() });
});

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

module.exports = { app, server };

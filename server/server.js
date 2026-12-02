const fs = require('fs');
const path = require('path');
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const { connectDB } = require('./config/db');
const { seedItems } = require('./seed');
const itemRoutes = require('./routes/itemRoutes');

dotenv.config();

const app = express();
let dbMode = 'disconnected';

app.use(cors());
app.use(express.json({ limit: '10mb' }));

app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'campusfind-mern-api',
    databaseMode: dbMode,
  });
});

app.use('/api/items', itemRoutes);

// Serve built React app in production, or fallback to legacy public/ if dist isn't built
const clientDist = path.join(__dirname, '../client/dist');
const staticDir = fs.existsSync(clientDist)
  ? clientDist
  : path.join(__dirname, '../public');

app.use(express.static(staticDir));

app.get('*', (req, res, next) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({ message: `API route not found: ${req.originalUrl}` });
  }
  const indexFile = path.join(staticDir, 'index.html');
  if (fs.existsSync(indexFile)) {
    return res.sendFile(indexFile);
  }
  return next();
});

app.use((err, req, res, next) => {
  const status = err.name === 'CastError' || err.name === 'ValidationError' ? 400 : err.statusCode || 500;
  res.status(status).json({ message: err.message || 'Internal server error' });
});

const PORT = process.env.PORT || 5000;

if (require.main === module) {
  connectDB()
    .then(async ({ isInMemory }) => {
      dbMode = isInMemory ? 'in-memory-mongodb' : 'mongodb';
      await seedItems({ onlyIfEmpty: true });
      app.listen(PORT, () => {
        console.log(`CampusFind server running on http://localhost:${PORT} (${dbMode})`);
      });
    })
    .catch((err) => {
      console.error('MongoDB connection error:', err.message);
      process.exit(1);
    });
}

module.exports = app;

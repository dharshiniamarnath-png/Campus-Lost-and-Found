const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.static(path.join(__dirname, '../public')));

const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/campus_lost_found';
mongoose.connect(MONGO_URI)
  .then(() => console.log('Connected to MongoDB:', MONGO_URI))
  .catch((err) => console.error('MongoDB connection error:', err));

const itemSchema = new mongoose.Schema({
  type: { type: String, enum: ['LOST', 'FOUND'], required: true },
  title: { type: String, required: true },
  category: { type: String, required: true },
  location: { type: String, required: true },
  date: { type: String, required: true },
  description: { type: String, required: true },
  imageUrl: { type: String, default: '' },
  reporterName: { type: String, required: true },
  reporterContact: { type: String, required: true },
  securityPrompt: { type: String, default: '' },
  status: { type: String, enum: ['LOST', 'FOUND', 'RESOLVED'], default: 'LOST' },
  resolvedBy: { type: String, default: null }
}, { timestamps: true });

const Item = mongoose.model('Item', itemSchema);

app.get('/api/items', async (req, res) => {
  const docs = await Item.find().sort({ createdAt: -1 });
  res.json(docs);
});

app.post('/api/items', async (req, res) => {
  const created = await Item.create(req.body);
  res.status(201).json(created);
});

app.patch('/api/items/:id/claim', async (req, res) => {
  const updated = await Item.findByIdAndUpdate(
    req.params.id,
    { status: 'RESOLVED', resolvedBy: req.body.resolvedBy },
    { new: true }
  );
  res.json(updated);
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`CampusFind server running on http://localhost:${PORT}`));

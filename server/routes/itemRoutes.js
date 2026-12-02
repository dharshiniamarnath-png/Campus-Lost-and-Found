const express = require('express');
const Item = require('../models/Item');
const { seedItems } = require('../seed');

const router = express.Router();

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * GET /api/items
 * Optional query filters: status, category, location, search
 */
router.get('/', async (req, res, next) => {
  try {
    const { status, category, location, search } = req.query;
    const filter = {};

    if (status && status !== 'ALL') {
      filter.status = status;
    }
    if (category && category !== 'ALL') {
      filter.category = category;
    }
    if (location && location !== 'ALL') {
      filter.location = location;
    }
    if (search && search.trim()) {
      const regex = new RegExp(escapeRegex(search.trim()), 'i');
      filter.$or = [
        { title: regex },
        { description: regex },
        { location: regex },
        { reporterName: regex },
      ];
    }

    const docs = await Item.find(filter).sort({ createdAt: -1 });
    res.json(docs);
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/items
 * Create a new lost or found item document
 */
router.post('/', async (req, res, next) => {
  try {
    const {
      type,
      title,
      category,
      location,
      date,
      description,
      imageUrl,
      reporterName,
      reporterContact,
      securityPrompt,
    } = req.body;

    if (!type || !title || !category || !location || !date || !description || !reporterName || !reporterContact) {
      return res.status(400).json({ message: 'Please fill in all required item fields.' });
    }

    const created = await Item.create({
      type,
      title,
      category,
      location,
      date,
      description,
      imageUrl: imageUrl || '',
      reporterName,
      reporterContact,
      securityPrompt: securityPrompt || 'Verify unique marks with reporter',
      status: type,
      resolvedBy: null,
    });

    res.status(201).json(created);
  } catch (error) {
    next(error);
  }
});

/**
 * PATCH /api/items/:id/claim
 * Verify ownership / mark item as RESOLVED
 */
router.patch('/:id/claim', async (req, res, next) => {
  try {
    const { resolvedBy, claimantAnswer } = req.body;
    if (!resolvedBy || !resolvedBy.trim()) {
      return res.status(400).json({ message: 'Claimant name and roll number are required.' });
    }

    const updated = await Item.findByIdAndUpdate(
      req.params.id,
      {
        status: 'RESOLVED',
        resolvedBy: resolvedBy.trim(),
        claimantAnswer: claimantAnswer ? claimantAnswer.trim() : '',
      },
      { new: true, runValidators: true }
    );

    if (!updated) {
      return res.status(404).json({ message: 'Item not found.' });
    }

    res.json(updated);
  } catch (error) {
    next(error);
  }
});

/**
 * DELETE /api/items/:id
 * Remove an item listing from MongoDB
 */
router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await Item.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ message: 'Item not found.' });
    }
    res.json({ message: 'Item deleted', _id: req.params.id });
  } catch (error) {
    next(error);
  }
});

/**
 * POST /api/items/reset
 * Reset MongoDB collection back to the sample campus dataset
 */
router.post('/reset', async (req, res, next) => {
  try {
    const docs = await seedItems({ onlyIfEmpty: false });
    res.json(docs);
  } catch (error) {
    next(error);
  }
});

module.exports = router;

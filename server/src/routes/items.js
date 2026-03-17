const express = require('express');
const Item = require('../models/Item');
const auth = require('../middleware/auth');

const router = express.Router();

router.use(auth);

// GET - list user's items
router.get('/', async (req, res, next) => {
  try {
    const items = await Item.find({ owner: req.userId }).sort({ createdAt: -1 });
    res.json(items);
  } catch (err) {
    next(err);
  }
});

// POST - create
router.post('/', async (req, res, next) => {
  try {
    const { title, category } = req.body;
    if (!title) return res.status(400).json({ message: 'Title required' });
    const item = new Item({ title, category, owner: req.userId });
    await item.save();
    res.status(201).json(item);
  } catch (err) {
    next(err);
  }
});

// PUT - update
router.put('/:id', async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    if (item.owner.toString() !== req.userId) return res.status(403).json({ message: 'Forbidden' });

    const { title, category, completed } = req.body;
    if (title !== undefined) item.title = title;
    if (category !== undefined) item.category = category;
    if (completed !== undefined) item.completed = completed;
    await item.save();
    res.json(item);
  } catch (err) {
    next(err);
  }
});

// DELETE
router.delete('/:id', async (req, res, next) => {
  try {
    const item = await Item.findById(req.params.id);
    if (!item) return res.status(404).json({ message: 'Not found' });
    if (item.owner.toString() !== req.userId) return res.status(403).json({ message: 'Forbidden' });

    await item.deleteOne();
    res.json({ message: 'Deleted' });
  } catch (err) {
    next(err);
  }
});

module.exports = router;

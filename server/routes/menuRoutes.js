import express from 'express'
import MenuItem from '../models/MenuItem.js'

const router = express.Router()

// Get all menu items
router.get('/', async (req, res) => {
  try {
    const menuItems = await MenuItem.find({ available: true })
    res.json(menuItems)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get menu items by category
router.get('/category/:category', async (req, res) => {
  try {
    const items = await MenuItem.find({ category: req.params.category, available: true })
    res.json(items)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Get single menu item
router.get('/:id', async (req, res) => {
  try {
    const item = await MenuItem.findById(req.params.id)
    if (!item) return res.status(404).json({ error: 'Item not found' })
    res.json(item)
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

// Create menu item (admin only)
router.post('/', async (req, res) => {
  try {
    const item = new MenuItem(req.body)
    await item.save()
    res.status(201).json(item)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Update menu item (admin only)
router.put('/:id', async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!item) return res.status(404).json({ error: 'Item not found' })
    res.json(item)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
})

// Delete menu item (admin only)
router.delete('/:id', async (req, res) => {
  try {
    const item = await MenuItem.findByIdAndDelete(req.params.id)
    if (!item) return res.status(404).json({ error: 'Item not found' })
    res.json({ message: 'Item deleted' })
  } catch (error) {
    res.status(500).json({ error: error.message })
  }
})

export default router

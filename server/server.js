import express from 'express'
import mongoose from 'mongoose'
import cors from 'cors'
import dotenv from 'dotenv'

// Load environment variables
dotenv.config()

// Import routes
import menuRoutes from './routes/menuRoutes.js'
import orderRoutes from './routes/orderRoutes.js'
import userRoutes from './routes/userRoutes.js'

// Import models for seeding
import MenuItem from './models/MenuItem.js'

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// MongoDB Connection
const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)
    console.log('✅ MongoDB connected successfully')

    // Seed menu items if collection is empty
    const count = await MenuItem.countDocuments()
    if (count === 0) {
      await seedMenuItems()
    }
  } catch (error) {
    console.error('❌ MongoDB connection failed:', error.message)
    process.exit(1)
  }
}

// Seed menu items
const seedMenuItems = async () => {
  const menuItems = [
    // Beverages
    { name: 'Masala Chai', price: 120, category: 'Beverages', description: 'Traditional Indian spiced tea' },
    { name: 'Sweet Lassi', price: 150, category: 'Beverages', description: 'Creamy yogurt drink' },
    { name: 'Salted Lassi', price: 150, category: 'Beverages', description: 'Salted yogurt drink' },
    { name: 'Jal Jeera', price: 100, category: 'Beverages', description: 'Refreshing cumin water' },
    { name: 'Aam Panna', price: 130, category: 'Beverages', description: 'Raw mango drink' },
    { name: 'Nimbu Pani', price: 80, category: 'Beverages', description: 'Lemonade' },

    // Main Courses
    { name: 'Butter Chicken', price: 450, category: 'Main Courses', description: 'Tender chicken in creamy tomato sauce' },
    { name: 'Paneer Tikka Masala', price: 420, category: 'Main Courses', description: 'Cottage cheese in spiced cream sauce' },
    { name: 'Chicken Biryani', price: 380, category: 'Main Courses', description: 'Fragrant rice with chicken' },
    { name: 'Masala Dosa', price: 320, category: 'Main Courses', description: 'Crispy rice cake with spiced filling' },
    { name: 'Chole Bhature', price: 300, category: 'Main Courses', description: 'Fried bread with chickpea curry' },

    // Appetizers
    { name: 'Samosa (4 pcs)', price: 120, category: 'Appetizers', description: 'Crispy fried pastry' },
    { name: 'Pakora Mix', price: 150, category: 'Appetizers', description: 'Mixed vegetable fritters' },
    { name: 'Spring Roll (4 pcs)', price: 140, category: 'Appetizers', description: 'Crispy spring rolls' },
    { name: 'Paneer Pakora', price: 180, category: 'Appetizers', description: 'Fried cottage cheese fritters' },

    // Breads
    { name: 'Garlic Naan', price: 80, category: 'Breads', description: 'Garlic flavored flatbread' },
    { name: 'Tandoori Roti', price: 60, category: 'Breads', description: 'Traditional Indian bread' },
    { name: 'Butter Naan', price: 70, category: 'Breads', description: 'Soft naan with butter' },
    { name: 'Aloo Paratha', price: 90, category: 'Breads', description: 'Flatbread stuffed with potatoes' },
  ]

  try {
    await MenuItem.insertMany(menuItems)
    console.log('✅ Menu items seeded successfully')
  } catch (error) {
    console.error('❌ Error seeding menu items:', error.message)
  }
}

// Routes
app.use('/api/menu', menuRoutes)
app.use('/api/orders', orderRoutes)
app.use('/api/users', userRoutes)

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'Server is running', timestamp: new Date() })
})

// Connect to MongoDB
connectDB()

// Start server
const PORT = process.env.PORT || 5000
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`)
  console.log(`📊 API Documentation:`)
  console.log(`   - Menu API: http://localhost:${PORT}/api/menu`)
  console.log(`   - Orders API: http://localhost:${PORT}/api/orders`)
  console.log(`   - Users API: http://localhost:${PORT}/api/users`)
  console.log(`   - Health: http://localhost:${PORT}/api/health`)
})

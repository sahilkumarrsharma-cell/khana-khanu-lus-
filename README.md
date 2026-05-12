# 🍽️ Khana Khanu Lus - Restaurant Ordering System

A full-stack restaurant ordering application built with React, Node.js, Express, and MongoDB. Features a beautiful UI with menu browsing, shopping cart, user authentication, and order management.

## ✨ Features

- 🎨 **Beautiful UI** - Responsive design with hover effects
- 🍲 **Menu Management** - Browse items by categories (Beverages, Main Courses, Appetizers, Breads)
- 🛒 **Shopping Cart** - Add/remove items, adjust quantities
- 👤 **User Authentication** - Register and login system
- 📦 **Order Management** - Place orders, track status
- 🗄️ **MongoDB Database** - Persistent data storage
- 🔐 **JWT Authentication** - Secure user sessions
- 📱 **Mobile Responsive** - Works on all devices

## 🛠️ Tech Stack

### Frontend
- **React 19** - UI library
- **Vite 8** - Build tool
- **CSS3** - Styling with animations
- **Fetch API** - Data fetching

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin requests

## 📋 Menu Items (19 Items)

### Beverages
- Masala Chai (₹120)
- Sweet Lassi (₹150)
- Salted Lassi (₹150)
- Jal Jeera (₹100)
- Aam Panna (₹130)
- Nimbu Pani (₹80)

### Main Courses
- Butter Chicken (₹450)
- Paneer Tikka Masala (₹420)
- Chicken Biryani (₹380)
- Masala Dosa (₹320)
- Chole Bhature (₹300)

### Appetizers
- Samosa (4 pcs) (₹120)
- Pakora Mix (₹150)
- Spring Roll (4 pcs) (₹140)
- Paneer Pakora (₹180)

### Breads
- Garlic Naan (₹80)
- Tandoori Roti (₹60)
- Butter Naan (₹70)
- Aloo Paratha (₹90)

## 🚀 Quick Start

### Prerequisites
- Node.js (v16+)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/your-username/khana-khanu-lus.git
cd khana-khanu-lus
```

2. **Backend Setup**
```bash
cd server
npm install
```

Create `.env` file:
```
MONGODB_URI=mongodb://localhost:27017/khana-khanu-lus
PORT=5000
NODE_ENV=development
JWT_SECRET=your_secret_key_here
```

Start MongoDB:
```bash
mongod
```

Start Backend:
```bash
npm start
```
Server runs on: **http://localhost:5000**

3. **Frontend Setup**
```bash
cd app
npm install
npm run dev
```
Frontend runs on: **http://localhost:5173**

## 📊 Project Structure

```
khana-khanu-lus/
├── app/                          # Frontend (React + Vite)
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Menu.jsx
│   │   │   ├── Reservation.jsx   # Cart/Orders
│   │   │   ├── Checkout.jsx
│   │   │   └── OrderConfirmed.jsx
│   │   ├── services/
│   │   │   └── api.js            # API calls
│   │   ├── App.jsx
│   │   └── App.css
│   ├── vite.config.js
│   └── package.json
│
├── server/                       # Backend (Node.js + Express)
│   ├── models/
│   │   ├── MenuItem.js
│   │   ├── User.js
│   │   └── Order.js
│   ├── routes/
│   │   ├── menuRoutes.js
│   │   ├── orderRoutes.js
│   │   └── userRoutes.js
│   ├── server.js
│   ├── .env
│   └── package.json
│
├── .gitignore
└── README.md
```

## 🔗 API Endpoints

### Menu
- `GET /api/menu` - Get all items
- `GET /api/menu/category/:category` - Get by category
- `GET /api/menu/:id` - Get single item
- `POST /api/menu` - Create item (admin)
- `PUT /api/menu/:id` - Update item (admin)
- `DELETE /api/menu/:id` - Delete item (admin)

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get all (admin)
- `GET /api/orders/user/:userId` - Get user orders
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id` - Update status (admin)
- `DELETE /api/orders/:id` - Cancel order

### Users
- `POST /api/users/register` - Register
- `POST /api/users/login` - Login
- `GET /api/users/:id` - Get profile
- `PUT /api/users/:id` - Update profile

## 💻 Usage

1. Open browser to **http://localhost:5173**
2. Browse menu by categories
3. Add items to cart
4. Register/Login
5. Place order
6. Track order status

## 🎯 Key Features Implementation

### Menu Display
- Items shown with images, names, and prices
- Hover effects on cards
- Category-based organization

### Shopping Cart
- Add/remove items
- Adjust quantities
- Real-time price calculation
- Cart persistence

### Order Management
- Place orders with delivery/takeaway options
- Order confirmation
- Order history tracking

## 📦 Database Models

### MenuItem
```javascript
{
  name: String,
  price: Number,
  category: String,
  description: String,
  image: String,
  available: Boolean
}
```

### User
```javascript
{
  name: String,
  email: String,
  phone: String,
  password: String (hashed),
  address: String,
  role: String (customer/admin)
}
```

### Order
```javascript
{
  user: ObjectId,
  items: Array,
  totalPrice: Number,
  status: String,
  deliveryType: String,
  paymentMethod: String,
  createdAt: Date
}
```

## 🔐 Authentication

- JWT-based authentication
- Passwords hashed with bcryptjs
- Token expires in 7 days
- Protected routes for admin

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints: 680px, 960px
- Flexbox and Grid layouts
- Touch-friendly buttons

## 🚢 Deployment

### Heroku Deployment (Backend)
```bash
heroku create khana-khanu-lus-server
git push heroku main
```

### Vercel Deployment (Frontend)
```bash
vercel
```

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📝 License

This project is licensed under the MIT License - see LICENSE file for details.

## 👨‍💻 Author

Your Name - [@your-twitter](https://twitter.com)

## 📞 Support

For support, email support@khanakanulus.com or open an issue on GitHub.

---

**Made with ❤️ using React, Node.js, and MongoDB**

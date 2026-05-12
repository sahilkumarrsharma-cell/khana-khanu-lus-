# Khana Khanu Lus - Restaurant Backend

Backend server for the Khana Khanu Lus restaurant app built with Node.js, Express, and MongoDB.

## Prerequisites

- Node.js (v16+)
- MongoDB (installed locally or running on localhost)
- npm or yarn

## Installation

1. Install dependencies:
```bash
cd server
npm install
```

2. Start MongoDB (if running locally):
```bash
# Windows
mongod

# macOS
brew services start mongodb-community

# Linux
sudo systemctl start mongod
```

3. Start the server:
```bash
npm run dev  # Development mode with nodemon
# or
npm start    # Production mode
```

The server will run on `http://localhost:5000`

## API Endpoints

### Menu Items
- `GET /api/menu` - Get all menu items
- `GET /api/menu/category/:category` - Get items by category
- `GET /api/menu/:id` - Get single item
- `POST /api/menu` - Create menu item (admin)
- `PUT /api/menu/:id` - Update menu item (admin)
- `DELETE /api/menu/:id` - Delete menu item (admin)

### Orders
- `POST /api/orders` - Create new order
- `GET /api/orders` - Get all orders (admin)
- `GET /api/orders/user/:userId` - Get user's orders
- `GET /api/orders/:id` - Get single order
- `PUT /api/orders/:id` - Update order status (admin)
- `DELETE /api/orders/:id` - Cancel order

### Users
- `POST /api/users/register` - Register new user
- `POST /api/users/login` - Login user
- `GET /api/users/:id` - Get user profile
- `PUT /api/users/:id` - Update user profile

## Database

Menu items, orders, and users are automatically seeded on first run.

### Collections
- **MenuItems** - Restaurant menu items
- **Users** - Customer accounts
- **Orders** - Customer orders

## Environment Variables

Check `.env` file for configuration:
- `MONGODB_URI` - MongoDB connection string
- `PORT` - Server port (default: 5000)
- `JWT_SECRET` - Secret key for JWT tokens

## Connect Frontend

Update your React app's API base URL:

```javascript
const API_BASE = 'http://localhost:5000/api'
```

Then use it in API calls:
```javascript
// Example: Get menu items
fetch(`${API_BASE}/menu`)
  .then(res => res.json())
  .then(data => console.log(data))
```

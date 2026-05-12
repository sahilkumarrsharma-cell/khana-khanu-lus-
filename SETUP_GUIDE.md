# 📖 Setup Guide - Khana Khanu Lus

## Step-by-Step Installation & Running

### **Prerequisites**
- Download and install [Node.js](https://nodejs.org/) (v16 or higher)
- Download and install [MongoDB Community](https://www.mongodb.com/try/download/community) (or use MongoDB Atlas)

---

## **Step 1: Clone/Extract Project**

```bash
cd "c:\Users\shekh\Desktop\khana khanu lus"
```

---

## **Step 2: Start MongoDB**

### Windows:
```bash
mongod
```

### macOS:
```bash
brew services start mongodb-community
```

### Linux:
```bash
sudo systemctl start mongod
```

✅ Keep this terminal running

---

## **Step 3: Start Backend Server**

Open **New Terminal** and run:

```bash
cd "c:\Users\shekh\Desktop\khana khanu lus\server"
npm install  # First time only
npm start
```

✅ You should see:
```
✅ MongoDB connected successfully
🚀 Server running on http://localhost:5000
```

---

## **Step 4: Start Frontend**

Open **Another New Terminal** and run:

```bash
cd "c:\Users\shekh\Desktop\khana khanu lus\app"
npm install  # First time only
npm run dev
```

✅ You should see:
```
VITE v8.0.11  ready in XXX ms
➜  Local:   http://localhost:5173/
```

---

## **Step 5: Open in Browser**

Go to: **http://localhost:5173**

🎉 **Your restaurant app is running!**

---

## 📋 Features to Try

1. ✅ Browse Menu (4 categories, 19 items)
2. ✅ View food images
3. ✅ Add items to cart
4. ✅ Place orders
5. ✅ Register/Login (coming soon)
6. ✅ Checkout process

---

## 🔗 Useful URLs

| Feature | URL |
|---------|-----|
| Frontend App | http://localhost:5173 |
| Backend API | http://localhost:5000 |
| Server Health | http://localhost:5000/api/health |
| Menu API | http://localhost:5000/api/menu |

---

## 🛑 If Something Goes Wrong

### MongoDB not connecting?
```bash
# Check if MongoDB is running
mongod --version

# Start MongoDB service
mongod
```

### Port 5000 already in use?
```bash
# Change PORT in server/.env
PORT=5001
```

### Dependencies missing?
```bash
cd server
npm install

cd ../app
npm install
```

### Clear cache and reinstall:
```bash
npm cache clean --force
rm -r node_modules package-lock.json
npm install
```

---

## 📁 Project Files

```
khana-khanu-lus/
├── app/                    # React Frontend
│   ├── src/components/    # UI Components
│   ├── src/services/      # API calls
│   └── src/App.jsx       # Main app
│
├── server/                # Node.js Backend
│   ├── models/           # Database schemas
│   ├── routes/           # API endpoints
│   └── server.js         # Main server
│
├── README.md             # Full documentation
└── .gitignore           # Git ignore file
```

---

## 🚀 Deployment (Optional)

### Deploy Backend to Heroku:
```bash
heroku create khana-khanu-lus-api
git push heroku main
```

### Deploy Frontend to Vercel:
```bash
cd app
npm run build
vercel
```

---

## ✅ Checklist

- [ ] Node.js installed
- [ ] MongoDB running
- [ ] Backend started (npm start in /server)
- [ ] Frontend started (npm run dev in /app)
- [ ] Can see app at http://localhost:5173
- [ ] Menu items visible
- [ ] Can add items to cart

---

## 📞 Need Help?

1. Check error messages in terminal
2. Make sure all ports are available
3. Verify MongoDB is running
4. Clear browser cache (Ctrl+Shift+Delete)
5. Restart all terminals

---

**Good luck! 🎉**

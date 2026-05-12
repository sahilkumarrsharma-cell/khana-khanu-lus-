// src/services/api.js
const API_BASE = 'http://localhost:5000/api'

// Menu API
export const menuAPI = {
  getAll: async () => {
    const res = await fetch(`${API_BASE}/menu`)
    return res.json()
  },
  getByCategory: async (category) => {
    const res = await fetch(`${API_BASE}/menu/category/${category}`)
    return res.json()
  },
  getById: async (id) => {
    const res = await fetch(`${API_BASE}/menu/${id}`)
    return res.json()
  },
}

// Order API
export const orderAPI = {
  create: async (orderData) => {
    const res = await fetch(`${API_BASE}/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderData),
    })
    return res.json()
  },
  getAll: async () => {
    const res = await fetch(`${API_BASE}/orders`)
    return res.json()
  },
  getByUser: async (userId) => {
    const res = await fetch(`${API_BASE}/orders/user/${userId}`)
    return res.json()
  },
  getById: async (id) => {
    const res = await fetch(`${API_BASE}/orders/${id}`)
    return res.json()
  },
  update: async (id, data) => {
    const res = await fetch(`${API_BASE}/orders/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    return res.json()
  },
}

// User API
export const userAPI = {
  register: async (userData) => {
    const res = await fetch(`${API_BASE}/users/register`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData),
    })
    return res.json()
  },
  login: async (email, password) => {
    const res = await fetch(`${API_BASE}/users/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })
    return res.json()
  },
  getProfile: async (id) => {
    const res = await fetch(`${API_BASE}/users/${id}`)
    return res.json()
  },
  update: async (id, data) => {
    const res = await fetch(`${API_BASE}/users/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
    return res.json()
  },
}

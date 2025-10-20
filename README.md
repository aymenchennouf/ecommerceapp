# 🛍️ Modern Ecommerce App

A full-stack ecommerce application built with React, Node.js, GraphQL, and Cloudflare R2 storage.

## ✨ Features

- **🏪 Product Management** - Complete CRUD operations for products
- **🖼️ Image Upload** - Cloudflare R2 integration for product images  
- **👥 User Management** - Authentication and user roles
- **🛒 Shopping Cart** - Add/remove items, manage quantities
- **📱 Responsive Design** - Works on desktop, tablet, and mobile
- **🔐 Admin Dashboard** - Manage products, users, and orders
- **🌐 Network Access** - Accessible across local network devices

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript
- **Vite** for development and building
- **Apollo Client** for GraphQL
- **Tailwind CSS** for styling
- **Framer Motion** for animations

### Backend
- **Node.js** with Express
- **Apollo Server** for GraphQL  
- **Prisma ORM** with SQLite
- **JWT** for authentication
- **Cloudflare R2** for image storage

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Cloudflare account (for R2 storage)

### Installation

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd ecommerce-app
   ```

2. **Install dependencies**
   ```bash
   # Backend
   cd backend && npm install
   
   # Frontend  
   cd ../frontend && npm install
   ```

3. **Set up environment variables**
   Create `backend/.env` with your Cloudflare R2 credentials

4. **Set up database**
   ```bash
   cd backend
   npx prisma generate
   npx prisma db push  
   npm run db:seed
   ```

## 🏃‍♂️ Running the Application

**Start both servers:**
```bash
# Backend (port 4000)
cd backend && npm run dev

# Frontend (port 5173)
cd frontend && npm run dev
```

**Access:**
- **Local**: http://localhost:5173
- **Network**: http://YOUR_IP:5173 (replace with your IP)

## 📱 Network Access

The app is configured for local network access. Connect any device to your WiFi and use your computer's IP address to access the app.

## 🔧 Configuration

See `backend/R2_SETUP.md` for Cloudflare R2 setup instructions.

---

**Built with ❤️ using modern web technologies**

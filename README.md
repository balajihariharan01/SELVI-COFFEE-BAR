# Selvi Coffee Bar - POS & Billing System

A complete, modern, and professional Point of Sale (POS) and Billing System for tea and coffee shops. Built with the MERN stack.

![Selvi Coffee Bar](https://img.shields.io/badge/Selvi-Coffee%20Bar-brown)
![Version](https://img.shields.io/badge/version-1.0.0-green)
![License](https://img.shields.io/badge/license-MIT-blue)

## 🚀 Features

### 📊 Dashboard

- Real-time sales statistics
- Today's total sales and bill count
- Monthly revenue overview
- Best-selling products
- Quick action buttons
- Recent orders list

### 🛒 Billing (POS)

- Fast, POS-style billing interface
- Click-to-add items
- Quantity increment/decrement
- Live total calculation
- Multiple payment methods (Cash/UPI)
- Instant bill generation

### 📦 Product Management

- Add, edit, delete products
- Categories: Tea, Coffee, Snacks
- Price management
- Availability toggle
- Clean product cards

### 🧾 Receipt Generation

- Thermal-style receipt layout
- Shop branding
- Itemized list with prices
- Print functionality
- Professional format

### 📋 Order History

- View all bills
- Date range filtering
- Payment method filter
- View receipts
- Delete orders (admin)

### 📈 Reports

- Daily/Weekly/Monthly sales
- Revenue summaries
- Category performance
- Visual charts
- Export-ready data

### 🔐 Authentication

- Admin login
- JWT-based authentication
- Protected routes
- Session persistence
- Secure logout

## 🛠 Tech Stack

### Frontend

- **React 18** with Vite
- **Tailwind CSS** for styling
- **React Router v6** for navigation
- **Framer Motion** for animations
- **React Icons** for icons
- **Axios** for API calls
- **React Hot Toast** for notifications
- **React to Print** for receipt printing

### Backend

- **Node.js** with Express
- **MongoDB** with Mongoose
- **JWT** for authentication
- **bcryptjs** for password hashing
- **CORS** for cross-origin requests

## 📁 Project Structure

```
selvi-coffee-bar/
├── backend/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   ├── authController.js
│   │   ├── billController.js
│   │   ├── dashboardController.js
│   │   └── productController.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── errorHandler.js
│   ├── models/
│   │   ├── Bill.js
│   │   ├── Counter.js
│   │   ├── Product.js
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── bills.js
│   │   ├── dashboard.js
│   │   └── products.js
│   ├── utils/
│   │   └── seeder.js
│   ├── .env
│   ├── package.json
│   └── server.js
│
├── frontend/
│   ├── public/
│   │   └── coffee-icon.svg
│   ├── src/
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   │   ├── MainLayout.jsx
│   │   │   │   ├── Sidebar.jsx
│   │   │   │   └── Topbar.jsx
│   │   │   ├── ui/
│   │   │   │   ├── Badge.jsx
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Card.jsx
│   │   │   │   ├── EmptyState.jsx
│   │   │   │   ├── Input.jsx
│   │   │   │   ├── LoadingSpinner.jsx
│   │   │   │   └── Modal.jsx
│   │   │   ├── ProtectedRoute.jsx
│   │   │   └── Receipt.jsx
│   │   ├── context/
│   │   │   └── AuthContext.jsx
│   │   ├── pages/
│   │   │   ├── Billing.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── Login.jsx
│   │   │   ├── NotFound.jsx
│   │   │   ├── Orders.jsx
│   │   │   ├── Products.jsx
│   │   │   ├── Reports.jsx
│   │   │   └── Settings.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. **Clone the repository**

   ```bash
   cd "selvi coffee bar"
   ```

2. **Setup Backend**

   ```bash
   cd backend
   npm install
   ```

3. **Configure Environment**

   The `.env` file is already created with default values:

   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/selvi-coffee-bar
   JWT_SECRET=selvi_coffee_bar_jwt_secret_key_2024
   JWT_EXPIRE=7d
   ```

   Update `MONGODB_URI` if using MongoDB Atlas.

4. **Setup Frontend**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start MongoDB** (if using local)

   ```bash
   mongod
   ```

2. **Start Backend Server**

   ```bash
   cd backend
   npm run dev
   ```

   Server runs at: http://localhost:5000

3. **Start Frontend** (new terminal)
   ```bash
   cd frontend
   npm run dev
   ```
   App runs at: http://localhost:5173

### Default Login Credentials

```
Email: admin@selvicoffeebar.com
Password: admin123
```

## 📱 Responsive Design

The application is fully responsive and works on:

- 📱 Mobile phones
- 📱 Tablets
- 💻 Desktops
- 🖥 Large screens

## 🎨 Design Theme

- **Primary Color**: Coffee Brown (#c56d34)
- **Secondary Color**: Cream (#fdf9f3)
- **Accent Color**: Sage Green (#5e6a4d)
- **Typography**: Inter & Poppins fonts
- **Style**: Rounded cards, soft shadows, elegant animations

## 🔒 API Endpoints

### Authentication

- `POST /api/auth/register` - Register admin
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/password` - Update password

### Products

- `GET /api/products` - Get all products
- `GET /api/products/available` - Get available products
- `GET /api/products/:id` - Get single product
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `PATCH /api/products/:id/toggle` - Toggle availability

### Bills

- `POST /api/bills` - Create bill
- `GET /api/bills` - Get all bills
- `GET /api/bills/today` - Get today's bills
- `GET /api/bills/:id` - Get single bill
- `DELETE /api/bills/:id` - Delete bill

### Dashboard

- `GET /api/dashboard/stats` - Get dashboard stats
- `GET /api/dashboard/report` - Get sales report
- `GET /api/dashboard/hourly` - Get hourly sales

## 🧪 Sample Data

The application automatically seeds:

- 1 Admin user
- 24 Sample products (Tea, Coffee, Snacks)

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Developer Notes

This is a production-ready application built for a real client. Key features:

- **Clean Architecture**: Modular components and services
- **Error Handling**: Comprehensive error handling on both frontend and backend
- **Validation**: Form validation on client and server side
- **Security**: JWT authentication, password hashing
- **Performance**: Optimized queries, pagination, lazy loading
- **UX**: Smooth animations, toast notifications, loading states

---

Made with ☕ for Selvi Coffee Bar

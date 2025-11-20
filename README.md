# E-commerce Shopping Cart Application

A simple shopping cart application built with React (frontend) and Express.js (backend). This project demonstrates basic e-commerce functionality including product listing, cart management, and API integration.

## 🚀 Features

- Display product catalog
- Add products to cart
- Remove products from cart
- Clear entire cart
- Real-time cart updates
- RESTful API backend

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- [Node.js](https://nodejs.org/) (v14 or higher)
- [npm](https://www.npmjs.com/) (comes with Node.js)

## 🛠️ Installation & Setup

### 1. Clone the Repository

```bash
git clone <repository-url>
cd interview
```

### 2. Backend Setup

Navigate to the backend directory and install dependencies:

```bash
cd backend
npm install
```

### 3. Frontend Setup

Navigate to the frontend directory and install dependencies:

```bash
cd ../frontend
npm install
```

## 🏃 Running the Application

You'll need to run both the backend and frontend servers simultaneously.

### Start the Backend Server

Open a terminal and run:

```bash
cd backend
node index.js
```

The backend API will start on `http://localhost:4000`

**For development with auto-reload:**
```bash
npx nodemon index.js
```

### Start the Frontend Development Server

Open a **new terminal** and run:

```bash
cd frontend
npm run dev
```

The frontend application will start on `http://localhost:5173` (default Vite port)

## 🌐 Accessing the Application

Once both servers are running:
- **Frontend:** Open your browser and navigate to `http://localhost:5173`
- **Backend API:** Available at `http://localhost:4000`

## 📁 Project Structure

```
interview/
├── backend/
│   ├── index.js              # Express server entry point
│   ├── package.json          # Backend dependencies
│   ├── data/
│   │   └── products.json     # Product data
│   └── routes/
│       ├── cart.js           # Cart API routes
│       └── products.js       # Products API routes
├── frontend/
│   ├── src/
│   │   ├── App.jsx           # Main React component
│   │   ├── api.js            # API integration
│   │   ├── App.css           # App styles
│   │   ├── index.css         # Global styles
│   │   └── main.jsx          # React entry point
│   ├── public/               # Static assets
│   ├── index.html            # HTML template
│   ├── package.json          # Frontend dependencies
│   └── vite.config.js        # Vite configuration
└── README.md                 # This file
```

## 🔌 API Endpoints

### Products
- `GET /products` - Get all products

### Cart
- `GET /cart` - Get cart contents
- `POST /cart` - Add item to cart
- `DELETE /cart` - Remove item from cart
- `DELETE /cart/clear` - Clear entire cart

## 🛠️ Technology Stack

### Backend
- **Express.js** v5.1.0 - Web framework
- **CORS** v2.8.5 - Cross-origin resource sharing
- **Nodemon** v3.1.11 - Development auto-reload (dev dependency)

### Frontend
- **React** v19.2.0 - UI library
- **Vite** v7.2.4 - Build tool and dev server
- **ESLint** v9.39.1 - Code linting

## 📝 Available Scripts

### Backend
```bash
node index.js          # Start the server
npx nodemon index.js   # Start with auto-reload
```

### Frontend
```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## 🔧 Configuration

### Backend Port
The backend server runs on port 4000 by default. To change this, set the `PORT` environment variable:

```bash
# Windows PowerShell
$env:PORT=3000; node index.js

# Linux/Mac
PORT=3000 node index.js
```

### Frontend API URL
If you change the backend port, update the API base URL in `frontend/src/api.js` accordingly.

## 🐛 Troubleshooting

### Port Already in Use
If you get a "port already in use" error:
- **Backend:** Kill the process using port 4000 or change the port
- **Frontend:** Kill the process using port 5173 or Vite will prompt for an alternative

### CORS Issues
Make sure the backend server is running and CORS is properly configured in `backend/index.js`

### Module Not Found
Run `npm install` in both backend and frontend directories

## 📄 License

This project is for interview/demonstration purposes.

## 👥 Contributing

This is a demo project for interview purposes. For any questions or issues, please contact the development team.

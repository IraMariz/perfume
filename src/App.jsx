import './App.css'
import { Routes, Route } from 'react-router-dom'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

// Public pages
import Home from './Home'
import About from './About'
import Login from './Login'
import Register from './Register'
import Shop from './shop'
import Collections from './Collections'
import CollectionView from "./CollectionView";
import Contact from "./Contact";

// Admin pages
import Dashboard from './admin/Dashboard'
import Users from './admin/Users'
import Reports from './admin/Reports'
import Settings from './admin/Settings'
import AdminLayout from './admin/AdminLayout'

function App() {
  return (
    <div className="app-wrapper d-flex flex-column min-vh-100">
      <Navbar />

      <div className="flex-grow-1">

        <Routes>
          {/* PUBLIC PAGES */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<div className="container mt-4"><About /></div>} />
          <Route path="/login" element={<div className="container mt-4"><Login /></div>} />
          <Route path="/register" element={<div className="container mt-4"><Register /></div>} />
          <Route path="/shop" element={<div className="container mt-4"><Shop /></div>} />
          <Route path="/collections" element={<div className="container mt-4"><Collections /></div>} />
          <Route path="/collections/:type" element={<CollectionView />} />
          <Route path="/contact" element={<div className="container mt-4"><Contact /></div>} />


          {/* ADMIN PAGES */}
          <Route path="/admin" element={<AdminLayout />}>
            <Route path="dashboard" element={<Dashboard />} />
            <Route path="users" element={<Users />} />
            <Route path="reports" element={<Reports />} />
            <Route path="settings" element={<Settings />} />
          </Route>
        </Routes>

      </div>

      <Footer />
    </div>
  )
}

export default App

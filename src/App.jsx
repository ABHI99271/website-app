import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'

import Home from './components/Home.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import FormValidation from './components/FormValidation.jsx'

function App() {
  return (
    <div>

      {/* Navbar */}
      <nav style={{ padding: "10px", background: "#222" }}>
        <Link style={{ color: "white", marginRight: "10px" }} to="/">Home</Link>
        <Link style={{ color: "white", marginRight: "10px" }} to="/about">About</Link>
        <Link style={{ color: "white", marginRight: "10px" }} to="/contact">Contact</Link>
        <Link style={{ color: "white" }} to="/form">Form</Link>
      </nav>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/form" element={<FormValidation />} />
        <Route path="*" element={<h1>Page Not Found </h1>} />
      </Routes>

    </div>
  )
}

export default App
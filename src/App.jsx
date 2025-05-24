import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate} from 'react-router-dom';
import Header from './components/Header'
import Navbar from './components/Navbar'
import Products from './components/Products'
import Product from './components/Product';
import Footer from './components/Footer'
import Contact from './components/Contact';
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const handleResize = () => { setWindowWidth(window.innerWidth) };
  useEffect(() => { window.addEventListener('resize', handleResize) });

  return ( 
    <div className='contaner'>
      <Router>
        <Routes>
          <Route path='/' element={
            <>
              <Header />
              <Navbar />
              <Products />
              <Footer />
            </>
            }/>
          <Route path="product/:id" element={<>
              <Header />
              <Product />
              <Navbar />
              <Footer />
            </>} />
          <Route path="contact" element={<>
              <Header />
              <Navbar />
              <Contact />
            </>} />
        </Routes>
      </Router>
    </div>
  )
}

export default App

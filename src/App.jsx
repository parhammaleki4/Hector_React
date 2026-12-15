import { BrowserRouter as Router, Routes, Route, Navigate} from 'react-router-dom';
import Header from './components/Header'
import Navbar from './components/Navbar'
import Products from './components/Products'
import Product from './components/Product';
import Footer from './components/Footer'
import Contact from './components/Contact';
import ScrollTop from './components/ScrollTop';
import Info from './components/Info';
import './App.css'

function App() {

  return ( 
    <div className='contaner'>
      <Router>
        <ScrollTop />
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
              <Footer />
            </>} />
          <Route path="info" element={<>
              <Header />
              <Navbar />
              <Info />
              <Footer />
            </>} />
        </Routes>
      </Router>
    </div>
  )
}

export default App

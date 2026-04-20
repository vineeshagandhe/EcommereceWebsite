import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { CartProvider } from './context/CartContext'
import { WishlistProvider } from './context/WishlistContext'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Wishlist from './pages/Wishlist'
import Cart from './pages/Cart'
import About from './pages/About'
import Contact from './pages/Contact'
import ProductDetail from './pages/ProductDetail'

function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <WishlistProvider>
          <Router>
            <div className="min-h-screen bg-[#080010] dark:bg-[#080010] text-white transition-colors duration-300">
              <Navbar />
              <main>
                <Routes>
                  <Route path="/"        element={<Home />} />
                  <Route path="/shop"    element={<Shop />} />
                  <Route path="/wishlist" element={<Wishlist />} />
                  <Route path="/cart"    element={<Cart />} />
                  <Route path="/about"   element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/product/:id" element={<ProductDetail />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </Router>
        </WishlistProvider>
      </CartProvider>
    </ThemeProvider>
  )
}

export default App

import { useState, useEffect } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { Search, Heart, ShoppingCart, Sun, Moon, Menu, X, Sparkles } from 'lucide-react'
import { useTheme } from '../../context/ThemeContext'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'

const navLinks = [
  { to: '/',        label: 'Home'    },
  { to: '/shop',    label: 'Shop'    },
  { to: '/about',   label: 'About'   },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme()
  const { cartCount }           = useCart()
  const { wishlistCount }       = useWishlist()
  const navigate                = useNavigate()

  const [isScrolled,  setIsScrolled]  = useState(false)
  const [menuOpen,    setMenuOpen]    = useState(false)
  const [searchOpen,  setSearchOpen]  = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on resize
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 768) setMenuOpen(false) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchOpen(false)
      setSearchQuery('')
    }
  }

  const navbarBase = `fixed top-0 left-0 right-0 z-50 transition-all duration-500`
  const navbarScrolled = isScrolled
    ? 'bg-black/30 backdrop-blur-2xl border-b border-white/10 shadow-xl shadow-black/20'
    : 'bg-transparent'

  return (
    <nav className={`${navbarBase} ${navbarScrolled}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* ── Logo ── */}
          <Link to="/" className="flex items-center gap-2 group flex-shrink-0">
            <Sparkles className="w-5 h-5 text-violet-400 group-hover:text-violet-300 transition-colors duration-200" />
            <span className="font-serif text-xl font-bold bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent tracking-wide">
              LUXE
            </span>
          </Link>

          {/* ── Desktop Nav Links ── */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-violet-600/20 text-violet-300'
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>

          {/* ── Icon Group ── */}
          <div className="flex items-center gap-0.5">

            {/* Search */}
            <button
              id="navbar-search-btn"
              onClick={() => { setSearchOpen(o => !o); setMenuOpen(false) }}
              className="p-2.5 rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-200"
              aria-label="Toggle search"
            >
              {searchOpen ? <X size={18} /> : <Search size={18} />}
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              id="navbar-wishlist-btn"
              className="relative p-2.5 rounded-full text-gray-300 hover:text-pink-400 hover:bg-white/10 transition-all duration-200"
              aria-label={`Wishlist — ${wishlistCount} item${wishlistCount !== 1 ? 's' : ''}`}
            >
              <Heart size={18} />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] bg-pink-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center leading-none">
                  {wishlistCount > 9 ? '9+' : wishlistCount}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link
              to="/cart"
              id="navbar-cart-btn"
              className="relative p-2.5 rounded-full text-gray-300 hover:text-violet-400 hover:bg-white/10 transition-all duration-200"
              aria-label={`Cart — ${cartCount} item${cartCount !== 1 ? 's' : ''}`}
            >
              <ShoppingCart size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] bg-violet-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center leading-none">
                  {cartCount > 9 ? '9+' : cartCount}
                </span>
              )}
            </Link>

            {/* Dark / Light Toggle */}
            <button
              id="navbar-theme-toggle"
              onClick={toggleTheme}
              className="p-2.5 rounded-full text-gray-300 hover:text-yellow-400 hover:bg-white/10 transition-all duration-200"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Mobile Hamburger */}
            <button
              id="navbar-menu-toggle"
              onClick={() => { setMenuOpen(o => !o); setSearchOpen(false) }}
              className="md:hidden p-2.5 rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-200"
              aria-label="Toggle menu"
            >
              {menuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>

        {/* ── Search Bar ── */}
        {searchOpen && (
          <div className="pb-4 animate-fade-in">
            <form onSubmit={handleSearch} className="relative max-w-2xl">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4 pointer-events-none" />
              <input
                id="navbar-search-input"
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="Search products, categories…"
                autoFocus
                className="w-full pl-10 pr-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl text-white placeholder-gray-400 focus:outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400 transition-all duration-200 text-sm"
              />
            </form>
          </div>
        )}
      </div>

      {/* ── Mobile Menu ── */}
      {menuOpen && (
        <div className="md:hidden bg-black/80 backdrop-blur-2xl border-t border-white/10 animate-fade-in">
          <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map(({ to, label }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={() => setMenuOpen(false)}
                className={({ isActive }) =>
                  `px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? 'bg-violet-600/20 text-violet-300'
                      : 'text-gray-300 hover:text-white hover:bg-white/10'
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </nav>
  )
}

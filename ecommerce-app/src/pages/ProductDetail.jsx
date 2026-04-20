import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { 
  ArrowLeft, ShoppingCart, Heart, Star, ShieldCheck, 
  Truck, ArrowRight, Check, Share2, Sparkles 
} from 'lucide-react'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import products from '../data/products'
import ProductCard from '../components/shop/ProductCard'

export default function ProductDetail() {
  const { id } = useParams()
  const { addToCart } = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Scroll to top on mount
    window.scrollTo(0, 0)
    
    // Find the product
    const found = products.find(p => p.id === parseInt(id))
    setProduct(found)
    setLoading(false)
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen bg-[#080010] pt-32 flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-violet-500/20 border-t-violet-500 rounded-full animate-spin" />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-[#080010] pt-32 text-center px-4">
        <h2 className="text-3xl font-serif font-bold text-white mb-4">Product Not Found</h2>
        <p className="text-gray-400 mb-8">We couldn't find the product you're looking for.</p>
        <Link 
          to="/shop" 
          className="inline-flex items-center gap-2 px-8 py-3 bg-violet-600 text-white rounded-2xl hover:bg-violet-500 transition-all font-semibold"
        >
          <ArrowLeft size={18} /> Back to Shop
        </Link>
      </div>
    )
  }

  const wishlisted = isWishlisted(product.id)
  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4)

  return (
    <div className="min-h-screen bg-[#080010] pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Breadcrumb */}
        <div className="flex items-center gap-3 mb-10 text-sm">
          <Link to="/shop" className="text-gray-500 hover:text-violet-400 transition-colors flex items-center gap-1.5">
            <ArrowLeft size={14} /> Shop
          </Link>
          <span className="text-white/10">/</span>
          <span className="text-gray-500">{product.category}</span>
          <span className="text-white/10">/</span>
          <span className="text-violet-300 font-medium truncate max-w-[200px]">{product.title}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
          
          {/* ── Left: Image Gallery ── */}
          <div className="space-y-6">
            <div className="relative aspect-square rounded-3xl overflow-hidden glass-card group">
              <img 
                src={product.image} 
                alt={product.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              
              <button 
                onClick={() => toggleWishlist(product)}
                className={`absolute top-6 right-6 p-3 rounded-full backdrop-blur-md border transition-all duration-300 ${
                  wishlisted 
                    ? 'bg-pink-500/30 border-pink-500/50 text-pink-400 scale-110' 
                    : 'bg-black/30 border-white/20 text-white/70 hover:bg-pink-500/20 hover:text-pink-400'
                }`}
              >
                <Heart size={22} fill={wishlisted ? 'currentColor' : 'none'} />
              </button>

              <div className="absolute bottom-6 left-6">
                 <span className="px-4 py-1.5 text-xs font-bold tracking-widest uppercase bg-black/50 backdrop-blur-md text-violet-300 border border-violet-500/30 rounded-full">
                    {product.category}
                 </span>
              </div>
            </div>

            {/* Simulated Thumbnails */}
            <div className="grid grid-cols-4 gap-4">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className={`aspect-square rounded-2xl overflow-hidden glass-card cursor-pointer border-2 transition-all ${i === 1 ? 'border-violet-500' : 'border-white/5 hover:border-white/20'}`}>
                  <img src={product.image} alt="" className={`w-full h-full object-cover opacity-${i === 1 ? '100' : '40 hover:opacity-100'}`} />
                </div>
              ))}
            </div>
          </div>

          {/* ── Right: Product Info ── */}
          <div className="flex flex-col">
            <div className="animate-fade-in">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20 text-violet-400 text-[10px] font-bold uppercase tracking-widest mb-4">
                <Sparkles size={12} /> New Season
              </div>
              
              <h1 className="font-serif text-4xl lg:text-5xl font-bold text-white mb-3">
                {product.title}
              </h1>

              <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center gap-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={16} 
                      className={i < Math.floor(product.rating) ? 'text-amber-400 fill-amber-400' : 'text-gray-700 fill-gray-700'} 
                    />
                  ))}
                  <span className="text-gray-400 text-sm ml-2 font-medium">({product.rating} / 5.0)</span>
                </div>
                <div className="h-4 w-px bg-white/10" />
                <span className="text-green-400 text-sm font-semibold flex items-center gap-1">
                  <Check size={14} /> In Stock
                </span>
              </div>

              <div className="text-3xl font-bold text-white mb-8">
                <span className="text-violet-400">₹</span>
                {product.price.toLocaleString('en-IN')}
              </div>

              <p className="text-gray-400 text-lg leading-relaxed mb-10">
                {product.description} Enhance your lifestyle with this premium selection. Crafted with the finest materials and cutting-edge design to ensure both style and functionality.
              </p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-10">
                <button 
                  onClick={() => addToCart(product)}
                  className="flex-1 inline-flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-violet-600 to-pink-600 text-white font-bold rounded-2xl hover:from-violet-500 hover:to-pink-500 transition-all duration-300 hover:shadow-2xl hover:shadow-violet-500/40 active:scale-95"
                >
                  <ShoppingCart size={20} />
                  Add to Cart
                </button>
                <button className="px-8 py-4 glass-btn rounded-2xl text-white font-semibold hover:bg-white/15 transition-all text-sm flex items-center justify-center gap-2">
                  <Share2 size={18} />
                  Share
                </button>
              </div>

              {/* Features List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-10 border-t border-white/5">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 flex-shrink-0">
                    <Truck size={18} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm mb-1">Free Delivery</h4>
                    <p className="text-gray-500 text-xs">On orders over ₹50,000</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-pink-400 flex-shrink-0">
                    <ShieldCheck size={18} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold text-sm mb-1">Secure Warranty</h4>
                    <p className="text-gray-500 text-xs">2-year premium warranty</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Related Products ── */}
        <div className="mt-24 pt-16 border-t border-white/5">
          <div className="flex items-center justify-between mb-10">
            <h2 className="font-serif text-3xl font-bold text-white">
              Related{' '}
              <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
                Products
              </span>
            </h2>
            <Link to="/shop" className="text-violet-400 hover:text-violet-300 text-sm font-semibold flex items-center gap-1 group">
              View Collection <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {related.map(p => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

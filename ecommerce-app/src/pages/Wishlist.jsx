import { Link } from 'react-router-dom'
import { Heart, ShoppingCart, Trash2, ArrowLeft, Sparkles } from 'lucide-react'
import { useWishlist } from '../context/WishlistContext'
import { useCart } from '../context/CartContext'

export default function Wishlist() {
  const { wishlist, removeFromWishlist } = useWishlist()
  const { addToCart }                    = useCart()

  /* ── Empty state ── */
  if (wishlist.length === 0) {
    return (
      <div className="min-h-screen pt-20 bg-[#080010] flex flex-col items-center justify-center text-center px-4">
        <div className="w-24 h-24 rounded-3xl bg-pink-500/10 border border-pink-500/20 flex items-center justify-center mb-6">
          <Heart size={40} className="text-pink-400" />
        </div>
        <h2 className="font-serif text-3xl font-bold text-white mb-3">Your wishlist is empty</h2>
        <p className="text-gray-400 max-w-sm mb-8">
          Save your favourite items by clicking the ♡ heart icon on any product card.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-violet-600 to-pink-600 text-white font-bold rounded-2xl hover:from-violet-500 hover:to-pink-500 transition-all hover:scale-105"
        >
          <Sparkles size={18} />
          Discover Products
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen pt-20 bg-[#080010]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">

        {/* Header */}
        <div className="flex items-center gap-4 mb-10">
          <Link
            to="/shop"
            className="p-2 rounded-full glass-card text-gray-300 hover:text-white hover:border-violet-500/40 transition-all"
            aria-label="Back to shop"
          >
            <ArrowLeft size={20} />
          </Link>
          <div>
            <h1 className="font-serif text-4xl font-bold text-white">
              My{' '}
              <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
                Wishlist
              </span>
            </h1>
            <p className="text-gray-400 mt-1">
              {wishlist.length} saved item{wishlist.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {wishlist.map(product => (
            <article
              key={product.id}
              className="glass-card rounded-2xl overflow-hidden group hover:border-violet-500/30 hover:shadow-xl hover:shadow-violet-500/10 transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                {/* Remove button */}
                <button
                  onClick={() => removeFromWishlist(product.id)}
                  className="absolute top-3 right-3 p-2 rounded-full bg-red-500/20 border border-red-500/30 text-red-400 hover:bg-red-500/40 hover:scale-110 transition-all"
                  aria-label={`Remove ${product.title} from wishlist`}
                >
                  <Trash2 size={14} />
                </button>

                {/* Category */}
                <span className="absolute top-3 left-3 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide bg-black/40 backdrop-blur-sm text-gray-200 border border-white/15 rounded-full">
                  {product.category}
                </span>
              </div>

              {/* Info */}
              <div className="p-4 flex flex-col flex-1">
                <h3 className="text-white font-semibold mb-1 line-clamp-1 group-hover:text-violet-300 transition-colors">
                  {product.title}
                </h3>
                <p className="text-gray-400 text-xs line-clamp-2 mb-4 flex-1 leading-relaxed">
                  {product.description}
                </p>
                <div className="flex items-center justify-between gap-3 mt-auto">
                  <span className="text-violet-400 font-bold text-base">
                    ₹{product.price.toLocaleString('en-IN')}
                  </span>
                  <button
                    onClick={() => addToCart(product)}
                    className="flex items-center gap-1.5 px-3 py-2 glass-btn rounded-xl text-xs font-semibold text-white hover:bg-violet-600/30 hover:border-violet-500/40 transition-all"
                  >
                    <ShoppingCart size={13} />
                    Add to Cart
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}

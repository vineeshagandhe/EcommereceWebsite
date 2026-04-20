import { Link } from 'react-router-dom'
import { Heart, ShoppingCart, Star } from 'lucide-react'
import { useCart } from '../../context/CartContext'
import { useWishlist } from '../../context/WishlistContext'

export default function ProductCard({ product }) {
  const { addToCart }                  = useCart()
  const { toggleWishlist, isWishlisted } = useWishlist()
  const wishlisted = isWishlisted(product.id)

  const filledStars = Math.floor(product.rating)

  return (
    <article className="group relative glass-card rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.025] hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-violet-500/15 hover:border-violet-500/30 flex flex-col">

      {/* ── Image ── */}
      <Link to={`/product/${product.id}`} className="relative overflow-hidden aspect-[4/3] block">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

        {/* Category badge */}
        <div className="absolute top-3 left-3">
          <span className="px-2.5 py-1 text-[10px] font-semibold tracking-wide uppercase bg-black/40 backdrop-blur-sm text-gray-200 border border-white/15 rounded-full">
            {product.category}
          </span>
        </div>

        {/* Wishlist button */}
        <button
          id={`wishlist-btn-${product.id}`}
          onClick={() => toggleWishlist(product)}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-sm border transition-all duration-200 ${
            wishlisted
              ? 'bg-pink-500/30 border-pink-500/50 text-pink-400 scale-110'
              : 'bg-black/30 border-white/20 text-white/70 hover:bg-pink-500/20 hover:border-pink-400/50 hover:text-pink-400'
          }`}
          aria-label={wishlisted ? `Remove ${product.title} from wishlist` : `Add ${product.title} to wishlist`}
          aria-pressed={wishlisted}
        >
          <Heart size={15} fill={wishlisted ? 'currentColor' : 'none'} />
        </button>
      </Link>

      {/* ── Content ── */}
      <div className="p-4 flex flex-col flex-1">

        {/* Stars */}
        <div className="flex items-center gap-0.5 mb-2">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              size={11}
              className={i < filledStars ? 'text-amber-400 fill-amber-400' : 'text-gray-600 fill-gray-600'}
            />
          ))}
          <span className="text-[11px] text-gray-400 ml-1.5">({product.rating})</span>
        </div>

        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-white text-sm mb-1 line-clamp-1 group-hover:text-violet-300 transition-colors duration-200">
            {product.title}
          </h3>
        </Link>
        <p className="text-gray-400 text-xs line-clamp-2 mb-4 leading-relaxed flex-1">
          {product.description}
        </p>

        {/* Price + CTA */}
        <div className="flex items-center justify-between gap-2 mt-auto">
          <span className="text-base font-bold text-white">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          <button
            id={`add-to-cart-btn-${product.id}`}
            onClick={() => addToCart(product)}
            className="flex items-center gap-1.5 px-3 py-2 glass-btn rounded-xl text-xs font-semibold text-white hover:bg-violet-600/30 hover:border-violet-500/40 transition-all duration-200 group/btn"
            aria-label={`Add ${product.title} to cart`}
          >
            <ShoppingCart size={13} className="group-hover/btn:scale-110 transition-transform duration-150" />
            Add to Cart
          </button>
        </div>
      </div>
    </article>
  )
}

import { Link } from 'react-router-dom'
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, Tag, ArrowRight } from 'lucide-react'
import { useCart } from '../context/CartContext'

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, cartTotal, clearCart } = useCart()

  /* ── Empty state ── */
  if (cart.length === 0) {
    return (
      <div className="min-h-screen pt-20 bg-[#080010] flex flex-col items-center justify-center text-center px-4">
        <div className="w-24 h-24 rounded-3xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center mb-6">
          <ShoppingBag size={40} className="text-violet-400" />
        </div>
        <h2 className="font-serif text-3xl font-bold text-white mb-3">Your cart is empty</h2>
        <p className="text-gray-400 max-w-sm mb-8">
          Add some amazing products to your cart and come back here to checkout.
        </p>
        <Link
          to="/shop"
          className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-violet-600 to-pink-600 text-white font-bold rounded-2xl hover:from-violet-500 hover:to-pink-500 transition-all hover:scale-105"
        >
          Start Shopping <ArrowRight size={18} />
        </Link>
      </div>
    )
  }

  const shipping   = cartTotal >= 50000 ? 0 : 499
  const tax        = Math.round(cartTotal * 0.18)
  const finalTotal = cartTotal + shipping + tax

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
              Shopping{' '}
              <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
                Cart
              </span>
            </h1>
            <p className="text-gray-400 mt-1">
              {cart.length} item{cart.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* ── Cart Items ── */}
          <div className="lg:col-span-2 space-y-4">
            {cart.map(item => (
              <div
                key={item.id}
                className="glass-card rounded-2xl p-4 flex gap-4 group hover:border-violet-500/25 transition-all duration-300"
              >
                {/* Thumbnail */}
                <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 bg-white/5">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="text-white font-semibold text-sm line-clamp-1">{item.title}</h3>
                      <p className="text-gray-500 text-xs mt-0.5">{item.category}</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-1.5 rounded-full text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-all flex-shrink-0"
                      aria-label={`Remove ${item.title} from cart`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    {/* Qty controls */}
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="w-7 h-7 rounded-full glass-card flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/15 transition-all"
                        aria-label="Decrease quantity"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="text-white font-bold w-5 text-center text-sm">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="w-7 h-7 rounded-full glass-card flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/15 transition-all"
                        aria-label="Increase quantity"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <span className="text-violet-400 font-bold text-sm">
                      ₹{(item.price * item.quantity).toLocaleString('en-IN')}
                    </span>
                  </div>
                </div>
              </div>
            ))}

            <button
              onClick={clearCart}
              className="flex items-center gap-1.5 text-xs text-gray-500 hover:text-red-400 transition-colors mt-2 px-2 py-1"
            >
              <Trash2 size={12} /> Clear entire cart
            </button>
          </div>

          {/* ── Order Summary ── */}
          <div className="lg:col-span-1">
            <div className="glass-card rounded-2xl p-6 sticky top-24">
              <h2 className="text-white font-bold text-lg mb-6">Order Summary</h2>

              <div className="space-y-3 mb-6 text-sm">
                <div className="flex justify-between text-gray-400">
                  <span>Subtotal</span>
                  <span className="text-white">₹{cartTotal.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'text-green-400 font-medium' : 'text-white'}>
                    {shipping === 0 ? 'FREE' : `₹${shipping}`}
                  </span>
                </div>
                <div className="flex justify-between text-gray-400">
                  <span>GST (18%)</span>
                  <span className="text-white">₹{tax.toLocaleString('en-IN')}</span>
                </div>
                <div className="h-px bg-white/10 my-2" />
                <div className="flex justify-between text-white font-bold text-base">
                  <span>Total</span>
                  <span>₹{finalTotal.toLocaleString('en-IN')}</span>
                </div>
              </div>

              {shipping > 0 && (
                <p className="text-xs text-violet-300 bg-violet-500/10 border border-violet-500/20 rounded-xl px-4 py-3 mb-5">
                  Add ₹{(50000 - cartTotal).toLocaleString('en-IN')} more for <strong>FREE</strong> shipping!
                </p>
              )}

              {/* Promo code */}
              <div className="flex gap-2 mb-5">
                <div className="relative flex-1">
                  <Tag className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-3.5 h-3.5" />
                  <input
                    type="text"
                    placeholder="Promo code"
                    className="w-full pl-8 pr-3 py-2.5 glass-card rounded-xl text-white text-xs placeholder-gray-500 focus:outline-none focus:border-violet-400 focus:ring-1 focus:ring-violet-400 transition-all"
                  />
                </div>
                <button className="px-4 py-2.5 glass-btn rounded-xl text-white text-xs font-semibold hover:bg-white/15 transition-all whitespace-nowrap">
                  Apply
                </button>
              </div>

              <button
                id="checkout-btn"
                className="w-full py-4 bg-gradient-to-r from-violet-600 to-pink-600 text-white font-bold rounded-2xl hover:from-violet-500 hover:to-pink-500 transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/30 hover:scale-[1.02]"
              >
                Proceed to Checkout
              </button>
              <Link
                to="/shop"
                className="block text-center text-gray-500 text-xs mt-4 hover:text-white transition-colors"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

import { Link } from 'react-router-dom'
import { ArrowRight, ShoppingBag, Star, Zap, Shield, Truck, ChevronDown } from 'lucide-react'
import ProductCard from '../components/shop/ProductCard'
import products from '../data/products'

const features = [
  {
    icon: Zap,
    title: 'Lightning Fast Delivery',
    desc: 'Next-day delivery to your doorstep with real-time order tracking at every step.',
  },
  {
    icon: Shield,
    title: '100% Secure Payments',
    desc: 'Bank-level SSL encryption & trusted payment gateways protect every transaction.',
  },
  {
    icon: Truck,
    title: '30-Day Free Returns',
    desc: 'Not in love with it? Return it within 30 days — hassle-free, no questions asked.',
  },
]

const stats = [
  { value: '10K+', label: 'Happy Customers' },
  { value: '500+', label: 'Premium Products'  },
  { value: '4.9★', label: 'Average Rating'    },
]

export default function Home() {
  const featured = products.slice(0, 4)

  return (
    <div className="min-h-screen">

      {/* ═══════════════════════════════════════
          HERO SECTION
      ═══════════════════════════════════════ */}
      <section className="relative min-h-screen flex items-center overflow-hidden">

        {/* Deep purple gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#07001a] via-[#130030] to-[#0a0020]" />

        {/* Animated glow orbs */}
        <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-violet-700/25 rounded-full blur-[140px] animate-float" />
        <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-pink-700/20 rounded-full blur-[140px] animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-indigo-600/10 rounded-full blur-[100px]" />

        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.12) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />

        {/* Hero content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20 pb-16">
          <div className="max-w-3xl animate-fade-in-up">

            {/* Pill badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-semibold tracking-wider uppercase mb-7">
              <Star size={12} className="fill-violet-300 text-violet-300" />
              Premium Collection 2024
            </div>

            {/* Headline */}
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-[1.08] tracking-tight mb-6">
              Discover
              <span className="block bg-gradient-to-r from-violet-400 via-pink-400 to-rose-400 bg-clip-text text-transparent">
                Luxury Redefined
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-lg sm:text-xl text-gray-300 leading-relaxed max-w-xl mb-10">
              Explore our curated collection of premium products — from cutting-edge electronics
              to timeless fashion. Crafted for those who live exceptionally.
            </p>

            {/* CTA row */}
            <div className="flex flex-col sm:flex-row gap-4 mb-14">
              <Link
                to="/shop"
                id="hero-shop-now-btn"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-violet-600 to-pink-600 text-white font-bold rounded-2xl hover:from-violet-500 hover:to-pink-500 transition-all duration-300 hover:shadow-2xl hover:shadow-violet-500/40 hover:scale-105 group"
              >
                <ShoppingBag size={20} />
                Shop Now
                <ArrowRight size={17} className="group-hover:translate-x-1 transition-transform duration-200" />
              </Link>
              <Link
                to="/about"
                id="hero-our-story-btn"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 glass-btn text-white font-semibold rounded-2xl hover:bg-white/15 transition-all duration-300"
              >
                Our Story
              </Link>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-10">
              {stats.map(({ value, label }) => (
                <div key={label}>
                  <div className="text-2xl font-extrabold text-white leading-none">{value}</div>
                  <div className="text-sm text-gray-400 mt-1">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-gray-500 animate-bounce">
          <ChevronDown size={22} />
        </div>
      </section>

      {/* ═══════════════════════════════════════
          FEATURES — dark, no white
      ═══════════════════════════════════════ */}
      <section className="py-24 bg-[#0d0020]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-white mb-4">
              Why Choose{' '}
              <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
                LUXE
              </span>
              ?
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              We go beyond selling products — we deliver an experience that exceeds expectations every time.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="glass-card rounded-2xl p-8 text-center group hover:border-violet-500/40 transition-all duration-300 hover:-translate-y-2 hover:shadow-xl hover:shadow-violet-500/10"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-violet-500/10 border border-violet-500/20 text-violet-400 mb-6 group-hover:bg-violet-500/20 group-hover:scale-110 transition-all duration-300">
                  <Icon size={28} />
                </div>
                <h3 className="text-white font-bold text-lg mb-3">{title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          NEW ARRIVALS
      ═══════════════════════════════════════ */}
      <section className="py-24 bg-[#080010]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="font-serif text-4xl font-bold text-white mb-3">
                New{' '}
                <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
                  Arrivals
                </span>
              </h2>
              <p className="text-gray-400">Hand-picked products for the discerning shopper</p>
            </div>
            <Link
              to="/shop"
              className="hidden md:flex items-center gap-2 px-5 py-2.5 glass-btn rounded-xl text-white text-sm font-medium hover:bg-white/15 transition-all group"
            >
              View All
              <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform duration-200" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featured.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 px-6 py-3 glass-btn rounded-xl text-white text-sm font-medium hover:bg-white/15 transition-all"
            >
              View All Products <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════
          BANNER CTA
      ═══════════════════════════════════════ */}
      <section className="py-20 bg-gradient-to-r from-violet-900/60 via-purple-900/40 to-pink-900/30 border-y border-violet-500/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-white mb-4">
            Ready to Elevate Your Style?
          </h2>
          <p className="text-gray-300 text-lg mb-8 max-w-xl mx-auto">
            Join over 10,000 customers who've upgraded their lifestyle with LUXE.
          </p>
          <Link
            to="/shop"
            id="banner-cta-btn"
            className="inline-flex items-center gap-2 px-10 py-4 bg-gradient-to-r from-violet-600 to-pink-600 text-white font-bold rounded-2xl hover:from-violet-500 hover:to-pink-500 transition-all duration-300 hover:shadow-2xl hover:shadow-violet-500/40 hover:scale-105"
          >
            Explore the Collection <ArrowRight size={18} />
          </Link>
        </div>
      </section>
    </div>
  )
}

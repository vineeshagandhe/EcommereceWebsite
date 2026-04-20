import { Link } from 'react-router-dom'
import { Sparkles, Instagram, Twitter, Github, Heart } from 'lucide-react'

const footerLinks = {
  Shop: [
    { label: 'Electronics', to: '/shop' },
    { label: 'Clothing',    to: '/shop' },
    { label: 'Footwear',    to: '/shop' },
    { label: 'Accessories', to: '/shop' },
  ],
  Company: [
    { label: 'About Us',  to: '/about'   },
    { label: 'Contact',   to: '/contact' },
    { label: 'Careers',   to: '#'        },
    { label: 'Blog',      to: '#'        },
  ],
  Legal: [
    { label: 'Privacy Policy',  to: '#' },
    { label: 'Terms of Service',to: '#' },
    { label: 'Cookie Policy',   to: '#' },
    { label: 'Refund Policy',   to: '#' },
  ],
}

const socials = [
  { icon: Twitter,   href: '#', label: 'Twitter'   },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Github,    href: '#', label: 'GitHub'    },
]

export default function Footer() {
  return (
    <footer className="bg-[#050008] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">

          {/* Brand */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-5 group">
              <Sparkles className="w-5 h-5 text-violet-400 group-hover:text-violet-300 transition-colors" />
              <span className="font-serif text-2xl font-bold bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
                LUXE
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-xs mb-6">
              Redefining premium shopping. Discover the finest products curated for those who live exceptionally.
            </p>

            {/* Newsletter */}
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-white text-xs placeholder-gray-500 focus:outline-none focus:border-violet-400 transition-all"
              />
              <button className="px-4 py-2.5 bg-violet-600 text-white text-xs font-medium rounded-xl hover:bg-violet-500 transition-colors whitespace-nowrap">
                Subscribe
              </button>
            </div>

            {/* Socials */}
            <div className="flex items-center gap-2 mt-5">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full glass-card flex items-center justify-center text-gray-400 hover:text-violet-400 hover:border-violet-500/40 transition-all duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, items]) => (
            <div key={title}>
              <h4 className="text-white font-semibold text-sm mb-5">{title}</h4>
              <ul className="space-y-3">
                {items.map(({ label, to }) => (
                  <li key={label}>
                    <Link
                      to={to}
                      className="text-gray-400 hover:text-violet-300 text-sm transition-colors duration-200"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs">
            © {new Date().getFullYear()} LUXE. All rights reserved.
          </p>
          <p className="text-gray-500 text-xs flex items-center gap-1.5">
            Made with <Heart size={12} className="text-pink-500 fill-pink-500" /> in India
          </p>
        </div>
      </div>
    </footer>
  )
}

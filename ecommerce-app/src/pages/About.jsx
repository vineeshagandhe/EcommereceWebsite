import { Heart, Award, Users, Globe } from 'lucide-react'

const values = [
  { icon: Heart,  title: 'Passion',       desc: 'Every product is chosen with love and care for our customers.' },
  { icon: Award,  title: 'Quality',       desc: 'We never compromise on quality. Only the best earns a place here.' },
  { icon: Users,  title: 'Community',     desc: 'Building a community of people who appreciate premium products.' },
  { icon: Globe,  title: 'Sustainability',desc: 'Committed to ethical sourcing and sustainable global practices.' },
]

const stats = [
  { stat: '2020',   label: 'Founded'          },
  { stat: '50K+',   label: 'Orders Delivered' },
  { stat: '500+',   label: 'Premium Products' },
  { stat: '4.9/5',  label: 'Customer Rating'  },
]

const team = [
  { name: 'Aryan Sharma', role: 'Founder & CEO',       avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80' },
  { name: 'Priya Mehta',  role: 'Head of Curation',    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&q=80' },
  { name: 'Rahul Verma',  role: 'Design Director',     avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80' },
]

export default function About() {
  return (
    <div className="min-h-screen bg-[#080010]">

      {/* ── Hero ── */}
      <section className="relative py-28 bg-gradient-to-b from-[#1a0035] to-[#080010] overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-violet-700/15 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-pink-700/10 rounded-full blur-[100px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl animate-fade-in-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-semibold uppercase tracking-wider mb-7">
              Our Story
            </div>
            <h1 className="font-serif text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Redefining What
              <span className="block bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
                Premium Means
              </span>
            </h1>
            <p className="text-gray-300 text-lg leading-relaxed max-w-2xl">
              Born in 2020, LUXE was founded on a simple belief: everyone deserves access to the finest products
              without traditional gatekeeping. We've curated a collection spanning electronics, fashion, and
              lifestyle — bringing true luxury to your doorstep.
            </p>
          </div>
        </div>
      </section>

      {/* ── Mission + Stats ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            <div>
              <h2 className="font-serif text-4xl font-bold text-white mb-6">
                Our{' '}
                <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
                  Mission
                </span>
              </h2>
              <div className="space-y-4 text-gray-300 leading-relaxed text-[15px]">
                <p>
                  We believe shopping should be an experience, not just a transaction. Every product in our
                  catalogue passes rigorous quality checks before it earns its place.
                </p>
                <p>
                  Our expert curators travel the world to discover exceptional products — from tech innovations
                  in Silicon Valley to handcrafted goods from artisans across India.
                </p>
                <p>
                  <span className="text-violet-400 font-semibold">Our vision</span> is to become the most
                  trusted destination for premium shopping, where quality, authenticity, and customer
                  experience are always paramount.
                </p>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-2 gap-5">
              {stats.map(({ stat, label }) => (
                <div
                  key={label}
                  className="glass-card rounded-2xl p-7 text-center hover:border-violet-500/40 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="font-serif text-3xl font-bold mb-2 bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
                    {stat}
                  </div>
                  <div className="text-gray-400 text-sm">{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Values ── */}
      <section className="py-24 bg-[#0d0020]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-4xl font-bold text-white text-center mb-14">
            What We{' '}
            <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
              Stand For
            </span>
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="glass-card rounded-2xl p-7 group hover:border-violet-500/40 hover:-translate-y-2 hover:shadow-xl hover:shadow-violet-500/10 transition-all duration-300"
              >
                <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 mb-5 group-hover:bg-violet-500/20 group-hover:scale-110 transition-all duration-300">
                  <Icon size={22} />
                </div>
                <h3 className="text-white font-bold text-base mb-2">{title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-4xl font-bold text-white text-center mb-14">
            Meet the{' '}
            <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
              Team
            </span>
          </h2>
          <div className="flex flex-wrap justify-center gap-8">
            {team.map(member => (
              <div
                key={member.name}
                className="glass-card rounded-2xl p-7 text-center w-56 hover:border-violet-500/40 hover:-translate-y-2 transition-all duration-300 group"
              >
                <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-4 ring-2 ring-violet-500/30 group-hover:ring-violet-500/60 transition-all">
                  <img src={member.avatar} alt={member.name} className="w-full h-full object-cover" />
                </div>
                <h3 className="text-white font-bold mb-1">{member.name}</h3>
                <p className="text-violet-400 text-sm">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}

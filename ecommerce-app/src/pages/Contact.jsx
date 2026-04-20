import { useState } from 'react'
import { Mail, MessageSquare, Send, MapPin, Phone, Clock, CheckCircle, AlertCircle } from 'lucide-react'

const contactInfo = [
  { icon: Mail,    label: 'Email',   value: 'hello@luxe.com'        },
  { icon: Phone,   label: 'Phone',   value: '+91 98765 43210'       },
  { icon: MapPin,  label: 'Address', value: 'Mumbai, Maharashtra'   },
  { icon: Clock,   label: 'Hours',   value: 'Mon–Sat, 9 am – 6 pm IST' },
]

const INIT = { name: '', email: '', subject: '', message: '' }

export default function Contact() {
  const [form,      setForm]      = useState(INIT)
  const [errors,    setErrors]    = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validate = () => {
    const e = {}
    if (!form.name.trim())      e.name    = 'Full name is required.'
    if (!form.email.trim())     e.email   = 'Email address is required.'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Please enter a valid email.'
    if (!form.message.trim())   e.message = 'Message is required.'
    else if (form.message.trim().length < 10)   e.message = 'Message must be at least 10 characters.'
    return e
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length) { setErrors(errs); return }
    setSubmitted(true)
    setForm(INIT)
    setErrors({})
  }

  const handleChange = ({ target: { name, value } }) => {
    setForm(prev => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }))
  }

  const fieldClass = (key) =>
    `w-full px-4 py-3 rounded-xl text-white text-sm placeholder-gray-500 bg-white/5 border transition-all duration-200 focus:outline-none focus:ring-1 ${
      errors[key]
        ? 'border-red-500/50 focus:border-red-400 focus:ring-red-400'
        : 'border-white/10 focus:border-violet-400 focus:ring-violet-400'
    }`

  return (
    <div className="min-h-screen bg-[#080010]">

      {/* ── Header ── */}
      <section className="relative py-28 bg-gradient-to-b from-[#1a0035] to-[#080010] overflow-hidden">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-violet-700/15 rounded-full blur-[130px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-500/30 text-violet-300 text-xs font-semibold uppercase tracking-wider mb-7">
            Get in Touch
          </div>
          <h1 className="font-serif text-5xl lg:text-6xl font-bold text-white mb-5 leading-tight">
            We'd Love to{' '}
            <span className="bg-gradient-to-r from-violet-400 to-pink-400 bg-clip-text text-transparent">
              Hear From You
            </span>
          </h1>
          <p className="text-gray-400 text-lg max-w-2xl">
            Have a question, feedback, or need help with an order? Our team usually responds within 24 hours.
          </p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-start">

          {/* ── Left: info + map ── */}
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
              {contactInfo.map(({ icon: Icon, label, value }) => (
                <div
                  key={label}
                  className="glass-card rounded-2xl p-5 group hover:border-violet-500/40 hover:-translate-y-1 transition-all duration-300"
                >
                  <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400 mb-4 group-hover:bg-violet-500/20 transition-colors">
                    <Icon size={17} />
                  </div>
                  <p className="text-gray-500 text-xs mb-1">{label}</p>
                  <p className="text-white font-medium text-sm">{value}</p>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div className="glass-card rounded-2xl h-56 flex flex-col items-center justify-center gap-3 border-dashed">
              <MapPin size={36} className="text-violet-400" />
              <div className="text-center">
                <p className="text-white font-medium text-sm">Mumbai, Maharashtra</p>
                <p className="text-gray-500 text-xs mt-1">India</p>
              </div>
            </div>
          </div>

          {/* ── Right: Form ── */}
          <div>
            {submitted ? (
              <div className="glass-card rounded-2xl p-12 text-center animate-fade-in">
                <div className="w-20 h-20 rounded-full bg-green-500/10 border border-green-500/20 flex items-center justify-center mx-auto mb-5">
                  <CheckCircle size={40} className="text-green-400" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-white mb-3">Message Sent!</h3>
                <p className="text-gray-400 mb-7 max-w-xs mx-auto">
                  Thank you for reaching out. We'll get back to you within 24 hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-7 py-3 glass-btn rounded-xl text-white font-medium hover:bg-white/15 transition-all"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <div className="glass-card rounded-2xl p-8">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center text-violet-400">
                    <MessageSquare size={17} />
                  </div>
                  <h2 className="text-white font-bold text-xl">Send a Message</h2>
                </div>

                <form id="contact-form" onSubmit={handleSubmit} noValidate className="space-y-5">

                  {/* Name */}
                  <div>
                    <label htmlFor="contact-name" className="block text-gray-300 text-xs font-semibold mb-1.5 uppercase tracking-wide">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className={fieldClass('name')}
                    />
                    {errors.name && (
                      <p className="flex items-center gap-1 text-red-400 text-xs mt-1.5">
                        <AlertCircle size={11} /> {errors.name}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="contact-email" className="block text-gray-300 text-xs font-semibold mb-1.5 uppercase tracking-wide">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className={fieldClass('email')}
                    />
                    {errors.email && (
                      <p className="flex items-center gap-1 text-red-400 text-xs mt-1.5">
                        <AlertCircle size={11} /> {errors.email}
                      </p>
                    )}
                  </div>

                  {/* Subject */}
                  <div>
                    <label htmlFor="contact-subject" className="block text-gray-300 text-xs font-semibold mb-1.5 uppercase tracking-wide">
                      Subject <span className="text-gray-600 normal-case">(optional)</span>
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="What's this about?"
                      className={fieldClass('subject')}
                    />
                  </div>

                  {/* Message */}
                  <div>
                    <label htmlFor="contact-message" className="block text-gray-300 text-xs font-semibold mb-1.5 uppercase tracking-wide">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us how we can help…"
                      rows={5}
                      className={`${fieldClass('message')} resize-none`}
                    />
                    {errors.message && (
                      <p className="flex items-center gap-1 text-red-400 text-xs mt-1.5">
                        <AlertCircle size={11} /> {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    id="contact-submit-btn"
                    className="w-full py-4 bg-gradient-to-r from-violet-600 to-pink-600 text-white font-bold rounded-2xl hover:from-violet-500 hover:to-pink-500 transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/30 hover:scale-[1.02] flex items-center justify-center gap-2"
                  >
                    <Send size={17} />
                    Send Message
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

import { useState } from 'react'

const BASE = '/site-finishing-touches'

const COMPANY = {
  name: 'Finishing Touches',
  fullName: 'Finishing Touches Handyman & Maintenance Services',
  tagline: 'Atlanta\'s Most Trusted Handyman — Veteran-Owned, Licensed & Insured',
  rating: 4.9,
  reviewCount: 341,
  phone: '(678) 559-4497',
  phoneRaw: '6785594497',
  address: 'Atlanta, GA',
  hours: 'Mon–Fri 8 AM – 6 PM',
  mapsLink: 'https://www.google.com/maps/place/Finishing+Touches+Handyman',
  mapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d212000!2d-84.45!3d33.75!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sFinishing+Touches+Handyman!5e0!3m2!1sen!2sus',
  facebook: 'https://www.facebook.com/ftupgrades',
  instagram: 'https://www.instagram.com/ftupgrades',
}

const SERVICES = [
  {
    title: 'Home Repairs',
    desc: 'From minor fixes to major projects — drywall patches, door adjustments, trim work, and general home repairs handled with precision and care.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M11.42 15.17L17.25 21A2.652 2.652 0 0021 17.25l-5.877-5.877M11.42 15.17l2.496-3.03c.317-.384.74-.626 1.208-.766M11.42 15.17l-4.655 5.653a2.548 2.548 0 11-3.586-3.586l6.837-5.63m5.108-.233c.55-.164 1.163-.188 1.743-.14a4.5 4.5 0 004.486-6.336l-3.276 3.277a3.004 3.004 0 01-2.25-2.25l3.276-3.276a4.5 4.5 0 00-6.336 4.486c.091 1.076-.071 2.264-.904 2.95l-.102.085" />
      </svg>
    ),
  },
  {
    title: 'TV Mounting',
    desc: 'Professional TV installation on any wall type. We handle bracket selection, cable concealment, and ensure a clean, secure mount every time.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M6 20.25h12m-7.5-3v3m3-3v3m-10.125-3h17.25c.621 0 1.125-.504 1.125-1.125V4.875c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
  },
  {
    title: 'Drywall Repair',
    desc: 'Expert drywall patching, texturing, and finishing. Whether it\'s a small hole or a large section, we restore your walls to a flawless finish.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
      </svg>
    ),
  },
  {
    title: 'Furniture Assembly',
    desc: 'Save time and frustration — we assemble all types of furniture quickly and correctly, from IKEA to custom pieces. Secure, level, and ready to use.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z" />
      </svg>
    ),
  },
  {
    title: 'Light Plumbing',
    desc: 'Faucet replacement, leaky toilet fixes, garbage disposal installs, and minor plumbing repairs. Fast, reliable solutions for common plumbing issues.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M9.75 3.104v5.714a2.25 2.25 0 01-.659 1.591L5 14.5M9.75 3.104c-.251.023-.501.05-.75.082m.75-.082a24.301 24.301 0 014.5 0m0 0v5.714c0 .597.237 1.17.659 1.591L19 14.5M14.25 3.104c.251.023.501.05.75.082M19 14.5l-1.5 4.5H6.5L5 14.5m14 0H5" />
      </svg>
    ),
  },
  {
    title: 'Light Electrical',
    desc: 'Light fixture installation, ceiling fan mounting, outlet and switch replacements. Safe, code-compliant electrical work by experienced professionals.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-8 h-8">
        <path d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
      </svg>
    ),
  },
]

const PROCESS_STEPS = [
  { step: '1', title: 'Call or Book Online', desc: 'Reach out by phone or book online. Tell us what you need and we\'ll schedule a convenient time that works for you.' },
  { step: '2', title: 'Free Estimate', desc: 'Our expert assesses the job on-site, explains exactly what\'s needed, and provides a transparent, no-obligation quote.' },
  { step: '3', title: 'Expert Craftsmanship', desc: 'Our skilled technicians complete the work efficiently and to the highest standards. We treat your home like our own.' },
  { step: '4', title: 'Satisfaction Guaranteed', desc: 'We walk you through the finished work and don\'t leave until you\'re 100% satisfied. Your happiness is our reputation.' },
]

const REVIEWS = [
  {
    name: 'Marcus T.',
    rating: 5,
    text: 'Incredible work! They mounted our 65-inch TV, concealed all the cables, and even installed floating shelves on either side. Clean, professional, and on time. Best handyman in Atlanta.',
  },
  {
    name: 'Jennifer H.',
    rating: 5,
    text: 'Called them for a long list of repairs — drywall patching, door adjustments, bathroom hardware replacement. They knocked it all out in one visit. Fair pricing and outstanding quality.',
  },
  {
    name: 'David R.',
    rating: 5,
    text: 'As a veteran myself, I appreciate their dedication and work ethic. Fixed our leaky faucet and installed a new ceiling fan in the same afternoon. Highly recommend Finishing Touches!',
  },
  {
    name: 'Samantha K.',
    rating: 5,
    text: 'We\'ve been using Finishing Touches for two years now. From accent walls to furniture assembly, they handle everything with care. Reliable, trustworthy, and always leave the space spotless.',
  },
]

function Stars({ rating }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          className={`w-5 h-5 ${i <= rating ? 'text-gold-400' : 'text-dark-700'}`}
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  )
}

function PhoneButton({ className = '', children, size = 'lg' }) {
  const sizeClasses = size === 'lg' ? 'px-8 py-4 text-lg' : 'px-6 py-3 text-base'
  return (
    <a
      href={`tel:${COMPANY.phoneRaw}`}
      className={`inline-flex items-center gap-3 bg-brand-600 hover:bg-brand-500 text-white font-semibold rounded-full transition-colors shadow-lg hover:shadow-xl ${sizeClasses} ${className}`}
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
        <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
      {children}
    </a>
  )
}

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-dark-950 text-dark-100 overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-40 bg-dark-950/80 backdrop-blur-md border-b border-dark-800/50">
        <div className="max-w-6xl mx-auto px-4 flex items-center justify-between h-16">
          <a href="#" className="font-display text-xl font-bold text-brand-400">Finishing Touches</a>
          <div className="hidden md:flex items-center gap-6 text-sm text-dark-300">
            <a href="#about" className="hover:text-brand-400 transition-colors">About</a>
            <a href="#services" className="hover:text-brand-400 transition-colors">Services</a>
            <a href="#process" className="hover:text-brand-400 transition-colors">Our Process</a>
            <a href="#reviews" className="hover:text-brand-400 transition-colors">Reviews</a>
            <a href="#contact" className="hover:text-brand-400 transition-colors">Contact</a>
          </div>
          <div className="flex items-center gap-3">
            <PhoneButton size="sm" className="hidden sm:inline-flex !px-4 !py-2 !text-sm">Call Now</PhoneButton>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden text-dark-300 hover:text-brand-400 transition-colors p-2"
              aria-label="Menu"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                {mobileMenuOpen ? (
                  <path d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                )}
              </svg>
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden bg-dark-950/95 backdrop-blur-md border-t border-dark-800/50 px-4 py-4 space-y-3">
            {['About', 'Services', 'Process', 'Reviews', 'Contact'].map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setMobileMenuOpen(false)}
                className="block text-dark-300 hover:text-brand-400 transition-colors py-2 text-lg"
              >
                {item === 'Process' ? 'Our Process' : item}
              </a>
            ))}
            <PhoneButton size="sm" className="w-full justify-center mt-2">
              {COMPANY.phone}
            </PhoneButton>
          </div>
        )}
      </nav>

      {/* Hero */}
      <header className="relative min-h-screen flex items-center justify-center pt-16">
        <div className="absolute inset-0 bg-gradient-to-br from-brand-900/40 via-dark-950/80 to-dark-950" />
        <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '40px 40px' }} />
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <div className="animate-fade-in-up">
            <div className="inline-flex items-center gap-2 bg-amber-500/10 backdrop-blur-sm rounded-full px-4 py-2 mb-4 border border-amber-500/20">
              <svg className="w-5 h-5 text-amber-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
              <span className="text-amber-300 text-sm font-medium">Veteran-Owned &bull; Licensed &bull; Insured</span>
            </div>
          </div>
          <div className="animate-fade-in-up delay-100">
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-6 border border-white/10">
              <Stars rating={5} />
              <span className="text-dark-200 text-sm font-medium">{COMPANY.rating} on Google ({COMPANY.reviewCount}+ reviews)</span>
            </div>
          </div>
          <h1 className="animate-fade-in-up delay-200 font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-tight mb-4">
            Atlanta&apos;s #1 Rated<br />
            <span className="text-brand-400">Handyman Service</span>
          </h1>
          <p className="animate-fade-in-up delay-300 text-dark-300 text-lg sm:text-xl max-w-2xl mx-auto mb-8">
            {COMPANY.tagline}
          </p>
          <div className="animate-fade-in-up delay-400 flex flex-col sm:flex-row gap-4 justify-center">
            <PhoneButton>
              Free Estimate — {COMPANY.phone}
            </PhoneButton>
            <a
              href="#services"
              className="inline-flex items-center gap-3 border-2 border-white/20 hover:border-white/40 text-white font-semibold rounded-full px-8 py-4 text-lg transition-colors"
            >
              Our Services
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </a>
          </div>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg className="w-6 h-6 text-dark-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </div>
      </header>

      {/* Trust Bar */}
      <section className="py-6 bg-dark-900/80 border-y border-dark-800/40">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-wrap justify-center gap-6 sm:gap-12 text-center">
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-brand-400">{COMPANY.reviewCount}+</p>
              <p className="text-dark-400 text-xs sm:text-sm">5-Star Reviews</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-brand-400">Veteran</p>
              <p className="text-dark-400 text-xs sm:text-sm">Owned & Operated</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-brand-400">100%</p>
              <p className="text-dark-400 text-xs sm:text-sm">Satisfaction Guarantee</p>
            </div>
            <div>
              <p className="text-2xl sm:text-3xl font-bold text-brand-400">Same Day</p>
              <p className="text-dark-400 text-xs sm:text-sm">Service Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <p className="text-brand-400 font-semibold text-sm uppercase tracking-widest mb-3">About Us</p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-6">
                Atlanta&apos;s trusted handyman experts
              </h2>
              <div className="space-y-4 text-dark-300 leading-relaxed">
                <p>
                  Finishing Touches Handyman &amp; Maintenance Services is a veteran-owned business proudly serving Atlanta and the surrounding communities. We bring military-grade discipline and attention to detail to every project we take on.
                </p>
                <p>
                  From TV mounting and drywall repair to furniture assembly and light plumbing, our skilled team handles it all. We believe in doing the job right the first time — no shortcuts, no cutting corners, just quality craftsmanship you can trust.
                </p>
                <p>
                  With a 4.9-star rating on Google and over 341 reviews, our commitment to excellence speaks for itself. Licensed and insured, we serve Atlanta, Vinings, Buckhead, Smyrna, Marietta, Douglasville, and Sandy Springs.
                </p>
              </div>
            </div>
            <div className="relative">
              <div className="rounded-2xl shadow-2xl w-full aspect-[4/3] bg-gradient-to-br from-brand-800/30 via-brand-900/20 to-dark-900 flex items-center justify-center border border-brand-700/20">
                <div className="text-center px-8">
                  <svg className="w-20 h-20 mx-auto text-brand-500/40 mb-4" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
                    <path d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
                  </svg>
                  <p className="text-brand-400/60 font-display text-xl font-bold">Veteran-Owned</p>
                  <p className="text-dark-500 text-sm mt-1">Licensed &amp; Insured</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -left-6 bg-brand-600 text-white rounded-xl px-6 py-4 shadow-xl">
                <p className="text-3xl font-bold">{COMPANY.rating}</p>
                <p className="text-sm opacity-90">Google Rating</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-20 sm:py-28 bg-dark-900/50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-brand-400 font-semibold text-sm uppercase tracking-widest mb-3">What We Do</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">Our Services</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SERVICES.map((item) => (
              <div
                key={item.title}
                className="bg-dark-900/80 border border-dark-800/60 rounded-2xl p-6 hover:border-brand-600/40 transition-colors group"
              >
                <div className="w-14 h-14 rounded-xl bg-brand-600/10 flex items-center justify-center text-brand-400 mb-5 group-hover:bg-brand-600/20 transition-colors">
                  {item.icon}
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-dark-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-12">
            <PhoneButton>Get a Free Quote — {COMPANY.phone}</PhoneButton>
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-brand-400 font-semibold text-sm uppercase tracking-widest mb-3">How It Works</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">Our 4-Step Process</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PROCESS_STEPS.map((item) => (
              <div key={item.step} className="relative bg-dark-900/80 border border-dark-800/60 rounded-2xl p-6 text-center">
                <div className="w-12 h-12 rounded-full bg-brand-600 text-white text-xl font-bold flex items-center justify-center mx-auto mb-5">
                  {item.step}
                </div>
                <h3 className="text-white font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-dark-400 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="py-20 sm:py-28 bg-dark-900/50">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-brand-400 font-semibold text-sm uppercase tracking-widest mb-3">Testimonials</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white mb-4">What Our Customers Say</h2>
            <div className="flex items-center justify-center gap-3">
              <Stars rating={5} />
              <span className="text-dark-300">{COMPANY.rating} on Google — {COMPANY.reviewCount}+ reviews</span>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {REVIEWS.map((review, i) => (
              <div key={i} className="bg-dark-900/80 border border-dark-800/60 rounded-2xl p-6">
                <Stars rating={review.rating} />
                <p className="text-dark-300 text-sm leading-relaxed mt-4 mb-5">&ldquo;{review.text}&rdquo;</p>
                <p className="text-white font-semibold text-sm">{review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service Area + Contact */}
      <section id="contact" className="py-20 sm:py-28">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <p className="text-brand-400 font-semibold text-sm uppercase tracking-widest mb-3">Serving Metro Atlanta</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white">Service Area</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 items-start">
            <div className="rounded-2xl overflow-hidden shadow-2xl border border-dark-800/60 aspect-video">
              <iframe
                src={COMPANY.mapsEmbed}
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: '320px' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Finishing Touches service area"
              />
            </div>
            <div className="space-y-6">
              <div className="bg-dark-900/80 border border-dark-800/60 rounded-2xl p-6">
                <h3 className="text-white font-semibold mb-4 text-lg">Contact Us</h3>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <svg className="w-5 h-5 text-brand-400 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                    </svg>
                    <a href={`tel:${COMPANY.phoneRaw}`} className="text-dark-300 text-sm hover:text-brand-400 transition-colors font-medium">
                      {COMPANY.phone}
                    </a>
                  </div>
                  <div className="flex items-start gap-3">
                    <svg className="w-5 h-5 text-brand-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                    </svg>
                    <div>
                      <p className="text-dark-300 text-sm">{COMPANY.address}</p>
                      <a href={COMPANY.mapsLink} target="_blank" rel="noopener noreferrer" className="text-brand-400 text-sm hover:text-brand-300 transition-colors">
                        View on Google Maps
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 pt-2">
                    <a href={COMPANY.facebook} target="_blank" rel="noopener noreferrer" className="text-dark-500 hover:text-brand-400 transition-colors" aria-label="Facebook">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                      </svg>
                    </a>
                    <a href={COMPANY.instagram} target="_blank" rel="noopener noreferrer" className="text-dark-500 hover:text-brand-400 transition-colors" aria-label="Instagram">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
              <div className="bg-dark-900/80 border border-dark-800/60 rounded-2xl p-6">
                <h3 className="text-white font-semibold mb-4 text-lg">Areas We Serve</h3>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  {['Atlanta', 'Vinings', 'Buckhead', 'Smyrna', 'Marietta', 'Douglasville', 'Sandy Springs', 'Midtown'].map((city) => (
                    <div key={city} className="flex items-center gap-2 text-dark-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0" />
                      {city}
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-dark-900/80 border border-dark-800/60 rounded-2xl p-6">
                <h3 className="text-white font-semibold mb-4 text-lg">Hours</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between py-2 border-b border-dark-800/40">
                    <span className="text-dark-300">Monday – Friday</span>
                    <span className="text-white font-medium">8 AM – 6 PM</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-dark-800/40">
                    <span className="text-dark-300">Saturday</span>
                    <span className="text-white font-medium">By Appointment</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-dark-300">Sunday</span>
                    <span className="text-white font-medium">Closed</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-20 sm:py-28 bg-gradient-to-br from-brand-900 via-brand-800 to-dark-950 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '32px 32px' }} />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4">
            Ready to fix it right?
          </h2>
          <p className="text-brand-100/80 text-lg mb-10 max-w-xl mx-auto">
            Get your free estimate today. Our expert team will assess your project and provide a transparent, no-obligation quote. Same-day service available.
          </p>
          <PhoneButton className="text-lg">
            Call Now — {COMPANY.phone}
          </PhoneButton>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark-950 border-t border-dark-800/50 py-10">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <p className="font-display text-xl font-bold text-brand-400 mb-1">{COMPANY.name}</p>
              <p className="text-dark-500 text-sm">Professional Handyman Services — {COMPANY.address}</p>
            </div>
            <div className="flex items-center gap-4">
              <a href={`tel:${COMPANY.phoneRaw}`} className="text-dark-500 hover:text-brand-400 transition-colors" aria-label="Call us">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                </svg>
              </a>
              <a href={COMPANY.facebook} target="_blank" rel="noopener noreferrer" className="text-dark-500 hover:text-brand-400 transition-colors" aria-label="Facebook">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href={COMPANY.instagram} target="_blank" rel="noopener noreferrer" className="text-dark-500 hover:text-brand-400 transition-colors" aria-label="Instagram">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                </svg>
              </a>
              <a href={COMPANY.mapsLink} target="_blank" rel="noopener noreferrer" className="text-dark-500 hover:text-brand-400 transition-colors" aria-label="Google Maps">
                <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <path d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                </svg>
              </a>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-dark-800/40 text-center">
            <p className="text-dark-600 text-xs">Developed by <span className="text-dark-500 font-medium">Binah Digital</span></p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App

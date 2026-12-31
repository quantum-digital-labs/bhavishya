import { useEffect, useState } from 'react'
import { Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight, Building2, Car, ChevronRight, Droplets, Fence, Hospital,
  Landmark, Leaf, MapPin, Menu, Phone, Plane, Ruler, ShieldCheck, Sparkles,
  Trees, University, Waves, X,
} from 'lucide-react'

declare global {
  interface Window {
    dataLayer: Array<Record<string, unknown>>
  }
}

const PHONE = '8019412604'
const WHATSAPP = '918019412604'

const fade = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.18 },
  transition: { duration: 0.65 },
}

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])
  return null
}

function Brand({ light = false }: { light?: boolean }) {
  return (
    <Link to="/" className="flex items-center gap-3" aria-label="Bhavishya Raaga home">
      <div className={`grid h-11 w-11 place-items-center rounded-full border ${light ? 'border-gold/70 text-gold' : 'border-gold text-forest'}`}>
        <Leaf size={21} />
      </div>
      <div className="leading-tight">
        <div className={`text-[10px] font-bold tracking-[0.22em] ${light ? 'text-white/75' : 'text-forest/65'}`}>SREE KARTIKEYA</div>
        <div className={`font-serif text-xl font-bold ${light ? 'text-white' : 'text-forest'}`}>BHAVISHYA RAAGA</div>
      </div>
    </Link>
  )
}

function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-forest/95 text-white backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Brand light />
        <nav className="hidden items-center gap-8 md:flex">
          <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Home</NavLink>
          <NavLink to="/contact" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>Contact</NavLink>
        </nav>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</button>
      </div>
      {open && (
        <nav className="border-t border-white/10 bg-forest px-5 py-5 md:hidden">
          <Link onClick={() => setOpen(false)} to="/" className="block py-3">Home</Link>
          <Link onClick={() => setOpen(false)} to="/contact" className="block py-3">Contact</Link>
        </nav>
      )}
    </header>
  )
}

function Footer() {
  return (
    <footer className="bg-[#071F17] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-16 md:grid-cols-3 lg:px-8">
        <div>
          <Brand light />
          <p className="mt-5 text-sm leading-7 text-white/65">Premium Villa Plots &amp; Housing, thoughtfully planned for a secure and beautiful future.</p>
        </div>
        <div>
          <h3 className="footer-title">Project</h3>
          <p className="mt-5 text-sm leading-7 text-white/65">Chalivendrapalem, Kankipadu<br />Vijayawada, Andhra Pradesh</p>
          <p className="mt-4 text-sm text-gold">Contact: Satwika Sharan</p>
          <a className="mt-2 block text-sm text-white/65" href={`tel:${PHONE}`}>{PHONE}</a>
        </div>
        <div>
          <h3 className="footer-title">Explore</h3>
          <div className="mt-5 flex flex-col gap-3 text-sm text-white/65">
            <Link to="/">Home</Link><Link to="/contact">Contact</Link>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-5 text-center text-xs tracking-wider text-white/45">© {new Date().getFullYear()} SREE KARTIKEYA PROJECTS. ALL RIGHTS RESERVED.</div>
    </footer>
  )
}

const highlights = [
  [ShieldCheck, 'APCRDA Approved Layout'], [Sparkles, '100% Vastu-Compliant Plots'],
  [Ruler, '30 ft & 40 ft Wide Roads'], [Droplets, 'Electricity & Drainage'],
  [Trees, 'Park & Plantation'], [Fence, 'Compound Wall'], [Leaf, '10% Open Space'],
  [Landmark, 'Spot Registration'], [Building2, 'Bank Loan Facility'],
]

const locations = [
  [MapPin, 'Benz Circle', '12 KM'], [Plane, 'Vijayawada Airport', '13 KM'],
  [Hospital, 'Kamineni Hospital', '12 KM'], [University, 'Andhra Pradesh High Court', '20 KM'],
  [Waves, 'Machilipatnam Port', '45 KM'],
]

function HomePage() {
  return (
    <main>
      <section className="relative min-h-[760px] h-screen overflow-hidden bg-forest pt-20">
        <img className="absolute inset-0 h-full w-full object-cover" src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=2200&q=90" alt="Premium gated residential villas" />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,27,19,.94)_0%,rgba(4,27,19,.72)_48%,rgba(4,27,19,.18)_100%)]" />
        <div className="relative mx-auto flex h-full max-w-7xl items-center px-5 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }} className="max-w-3xl text-white">
            <p className="mb-5 text-xs font-bold tracking-[0.38em] text-gold">SREE KARTIKEYA PROJECTS</p>
            <h1 className="font-serif text-6xl font-semibold leading-[0.88] sm:text-7xl lg:text-[96px]">BHAVISHYA<br /><span className="text-gold">RAAGA</span></h1>
            <p className="mt-5 font-serif text-2xl text-gold sm:text-3xl">Premium Villa Plots &amp; Housing</p>
            <p className="mt-7 max-w-xl text-lg leading-8 text-white/85">A wonderful opportunity for your dream home. Now is the time to invest well in your future.</p>
            <div className="mt-5 flex items-center gap-3 text-sm text-white/80"><MapPin className="text-gold" size={20} /> Chalivendrapalem, Kankipadu (Vijayawada)</div>
            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#venture" className="btn-gold">Explore Our Venture <ArrowRight size={17} /></a>
              <Link to="/contact" className="btn-outline">Contact Us</Link>
            </div>
          </motion.div>
        </div>
        <div className="absolute bottom-0 right-0 hidden w-[31%] border-l border-t border-white/15 bg-forest/80 p-6 text-white backdrop-blur-md lg:block">
          <p className="text-xs tracking-[0.25em] text-gold">SPECIAL OFFER</p>
          <p className="mt-2 font-serif text-4xl">₹15,999 <span className="font-sans text-sm">/ sq. yd.</span></p>
        </div>
      </section>

      <section id="venture" className="section bg-cream">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-[1fr_1.08fr] lg:px-8">
          <motion.div {...fade}>
            <p className="eyebrow">THE VENTURE</p>
            <h2 className="section-title mt-4">A Place Where Your Future Begins</h2>
            <p className="mt-7 text-lg leading-8 text-slate-600">Discover Bhavishya Raaga, a thoughtfully planned residential venture designed to bring your dream of owning a home closer to reality. Experience a peaceful residential environment with essential infrastructure and convenient connectivity.</p>
            <div className="mt-8 grid grid-cols-2 gap-4 text-sm font-semibold text-forest">
              {['Premium development', 'Planned open plots', 'Dream home ready', 'Investment opportunity'].map(x => (
                <div key={x} className="flex items-center gap-2"><ChevronRight className="text-gold" size={17} />{x}</div>
              ))}
            </div>
          </motion.div>
          <motion.div {...fade} className="relative">
            <img className="h-[520px] w-full rounded-sm object-cover shadow-2xl" src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=85" alt="Premium residential villa" />
            <div className="absolute -bottom-7 -left-5 hidden bg-gold px-8 py-6 text-forest shadow-xl sm:block">
              <p className="font-serif text-4xl font-bold">Crafted</p>
              <p className="text-xs font-bold tracking-[.2em]">FOR TOMORROW</p>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section bg-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <motion.div {...fade} className="text-center">
            <p className="eyebrow">DESIGNED FOR BETTER LIVING</p>
            <h2 className="section-title mt-4">Venture Highlights</h2>
          </motion.div>
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {highlights.map(([Icon, title], i) => (
              <motion.div {...fade} transition={{ duration: .55, delay: i * .035 }} key={title as string} className="feature-card">
                <div className="feature-icon"><Icon size={27} /></div>
                <div><span className="text-xs font-bold tracking-widest text-gold">0{i + 1}</span><h3 className="mt-2 font-serif text-xl font-bold text-forest">{title as string}</h3></div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-forest text-white">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <motion.div {...fade}>
            <p className="eyebrow">CONVENIENTLY CONNECTED</p>
            <h2 className="mt-4 max-w-3xl font-serif text-5xl leading-tight sm:text-6xl">Strategically Connected to Key Destinations</h2>
            <p className="mt-5 flex items-center gap-2 text-white/65"><MapPin className="text-gold" /> Chalivendrapalem, Kankipadu (Vijayawada)</p>
          </motion.div>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {locations.map(([Icon, name, distance]) => (
              <motion.div {...fade} key={name as string} className="location-card">
                <Icon className="text-gold" size={28} />
                <h3 className="mt-5 font-serif text-xl">{name as string}</h3>
                <p className="mt-2 text-3xl font-light text-gold">{distance as string}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section bg-cream">
        <motion.div {...fade} className="mx-auto grid max-w-7xl overflow-hidden lg:grid-cols-2">
          <div className="relative min-h-[430px] overflow-hidden">
            <img className="absolute inset-0 h-full w-full object-cover" src="https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1200&q=85" alt="Premium villa community" />
            <div className="absolute inset-0 bg-forest/25" />
          </div>
          <div className="bg-forest p-8 text-white sm:p-14">
            <p className="text-xs font-bold tracking-[.32em] text-gold">SPECIAL OFFER PRICE</p>
            <p className="mt-5 font-serif text-7xl text-gold">₹15,999</p>
            <p className="mt-2 text-lg">Only, per square yard.</p>
            <p className="mt-8 border-t border-white/15 pt-7 text-sm text-white/70">Bank loan facility available.</p>
            <h3 className="mt-10 font-serif text-3xl">Choose Your Property</h3>
            <div className="mt-5 space-y-3">
              {['Open Plots', '2BHK & 3BHK Homes', 'Premium Villas'].map(x => (
                <Link key={x} to="/contact" className="group flex items-center justify-between border-b border-white/15 pb-3 text-lg">{x}<ArrowRight className="text-gold transition-transform group-hover:translate-x-2" /></Link>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      <section className="relative overflow-hidden bg-[#091f17] py-24 text-center text-white">
        <div className="absolute inset-0 opacity-10 [background-image:radial-gradient(circle_at_center,#C69A35_1px,transparent_1px)] [background-size:24px_24px]" />
        <motion.div {...fade} className="relative mx-auto max-w-3xl px-5">
          <p className="eyebrow">YOUR NEXT CHAPTER</p>
          <h2 className="mt-5 font-serif text-5xl sm:text-6xl">A Secure Future for Your Family</h2>
          <p className="mt-6 text-lg text-white/70">An ideal place to invest and build your home.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <a href={`tel:${PHONE}`} className="btn-gold"><Phone size={17} /> Call Now</a>
          </div>
        </motion.div>
      </section>
    </main>
  )
}

function ContactPage() {
  return (
    <main className="bg-cream pt-20">
      <section className="relative min-h-[520px] overflow-hidden">
        <img className="absolute inset-0 h-full w-full object-cover" src="https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=2200&q=85" alt="Luxury residential entrance" />
        <div className="absolute inset-0 bg-forest/80" />
        <motion.div initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} className="relative mx-auto max-w-5xl px-5 py-28 text-center text-white">
          <p className="eyebrow">START YOUR JOURNEY</p>
          <h1 className="mt-5 font-serif text-5xl leading-tight sm:text-7xl">Let&apos;s Make Your Dream Home a Reality</h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/75">Interested in Bhavishya Raaga? Connect with us today to know more about our premium villa plots and housing opportunities.</p>
        </motion.div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <motion.div {...fade} className="bg-forest p-8 text-white sm:p-12">
            <p className="text-xs font-bold tracking-[.25em] text-gold">CONTACT INFORMATION</p>
            <h2 className="mt-5 font-serif text-4xl">Satwika Sharan</h2>
            <p className="mt-2 text-white/60">Project Consultant</p>
            <a href={`tel:${PHONE}`} className="mt-10 block border-y border-white/15 py-7 font-serif text-5xl text-gold">{PHONE}</a>
            <div className="mt-8 space-y-5 text-sm text-white/75">
              <p><strong className="block text-white">Project</strong>Bhavishya Raaga – Premium Villa Plots &amp; Housing</p>
              <p><strong className="block text-white">Location</strong>Chalivendrapalem, Kankipadu (Vijayawada)</p>
            </div>
            <div className="mt-9 grid gap-3 sm:grid-cols-2">
              <a href={`tel:${PHONE}`} className="btn-gold justify-center"><Phone size={17} /> Call Now</a>
              <a href={`https://wa.me/${WHATSAPP}?text=${encodeURIComponent('Hello, I am interested in Bhavishya Raaga. Please share more details.')}`} target="_blank" rel="noreferrer" className="btn-outline justify-center">WhatsApp</a>
            </div>
          </motion.div>
        </div>

        <motion.div {...fade} className="mt-16 overflow-hidden rounded-sm bg-white shadow-xl">
          <div className="grid md:grid-cols-[1fr_2fr]">
            <div className="p-8 sm:p-12">
              <p className="eyebrow">FIND US</p>
              <h2 className="mt-4 font-serif text-4xl text-forest">Project Location</h2>
              <p className="mt-5 leading-7 text-slate-600">Chalivendrapalem, Kankipadu, Vijayawada, Andhra Pradesh</p>
              <a className="mt-7 inline-flex items-center gap-2 font-bold text-forest" href="https://www.google.com/maps/search/?api=1&query=Chalivendrapalem%2C%20Kankipadu%2C%20Vijayawada" target="_blank" rel="noreferrer">Open in Google Maps <ArrowRight size={17} /></a>
            </div>
            <iframe title="Map location" className="h-[380px] w-full border-0 md:h-full" loading="lazy" src="https://www.google.com/maps?q=Chalivendrapalem%2C%20Kankipadu%2C%20Vijayawada&output=embed" />
          </div>
        </motion.div>
      </section>
    </main>
  )
}

export default function App() {
  useEffect(() => {
    const trackWhatsAppClick = (event: MouseEvent) => {
      if (!(event.target instanceof Element)) return

      const link = event.target.closest<HTMLAnchorElement>('a[href]')
      if (!link) return

      const hostname = link.hostname.toLowerCase()
      if (
        hostname !== 'wa.me' &&
        !hostname.endsWith('.wa.me') &&
        hostname !== 'whatsapp.com' &&
        !hostname.endsWith('.whatsapp.com')
      ) return

      window.dataLayer.push({
        event: 'whatsapp_click',
        whatsapp_link_url: link.href,
      })
    }

    document.addEventListener('click', trackWhatsAppClick)
    return () => document.removeEventListener('click', trackWhatsAppClick)
  }, [])

  return (
    <>
      <ScrollToTop />
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Routes>
      <Footer />
    </>
  )
}

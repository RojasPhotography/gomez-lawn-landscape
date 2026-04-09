import type { Metadata } from 'next';
import {
  Leaf, Scissors, Droplets, Shovel, TreePine, Star,
  Phone, Mail, MapPin, ChevronRight, CheckCircle2, ArrowRight
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Gomez Lawn & Landscape | Modesto, CA',
  description: 'Professional lawn care and landscape services in Modesto and the Central Valley. Mowing, design, irrigation, cleanup, and more. Get a free quote today.',
};

const services = [
  {
    icon: Scissors,
    title: 'Lawn Maintenance',
    desc: 'Regular mowing, edging, blowing, and trimming to keep your property looking its best every week.',
    color: 'bg-emerald-50',
  },
  {
    icon: Leaf,
    title: 'Landscape Design',
    desc: 'Custom landscape design and installation that transforms your outdoor space into something you\'re proud of.',
    color: 'bg-green-50',
  },
  {
    icon: Droplets,
    title: 'Irrigation Systems',
    desc: 'Installation, repair, and seasonal programming of sprinkler and drip irrigation systems.',
    color: 'bg-sky-50',
  },
  {
    icon: Shovel,
    title: 'Seasonal Cleanup',
    desc: 'Spring and fall cleanups, leaf removal, bed prep, and debris hauling to reset your yard every season.',
    color: 'bg-amber-50',
  },
  {
    icon: TreePine,
    title: 'Tree & Shrub Care',
    desc: 'Professional pruning, shaping, and trimming of trees and shrubs to promote healthy growth.',
    color: 'bg-lime-50',
  },
  {
    icon: Shovel,
    title: 'Hardscaping',
    desc: 'Patios, walkways, retaining walls, and decorative rock work that extend your living space outdoors.',
    color: 'bg-stone-50',
  },
];

const stats = [
  { value: '15+', label: 'Years in Business' },
  { value: '500+', label: 'Properties Served' },
  { value: '100%', label: 'Licensed & Insured' },
  { value: '5★', label: 'Google Rating' },
];

const testimonials = [
  {
    name: 'Maria T.',
    location: 'Modesto, CA',
    quote: 'Gomez Lawn has been maintaining our property for three years. Always on time, always professional, and our yard has never looked better. Highly recommend.',
  },
  {
    name: 'James R.',
    location: 'Turlock, CA',
    quote: 'They redesigned our entire backyard and it came out beyond what we imagined. The crew was respectful, clean, and finished ahead of schedule.',
  },
  {
    name: 'Sandra M.',
    location: 'Ceres, CA',
    quote: 'I\'ve tried three other lawn services over the years. Nobody compares. Fair pricing, great work, and they actually show up when they say they will.',
  },
];

const cities = [
  'Modesto', 'Turlock', 'Ceres', 'Riverbank', 'Oakdale',
  'Stockton', 'Manteca', 'Tracy', 'Merced', 'Patterson',
];

export default function HomePage() {
  return (
    <div className="min-h-screen" style={{ background: 'var(--warm-white)' }}>

      {/* ── NAVIGATION ─────────────────────────────────────────── */}
      <nav style={{ background: 'var(--green-dark)' }} className="sticky top-0 z-50 px-6 md:px-12 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: 'var(--gold)' }}>
            <Leaf size={18} style={{ color: 'var(--green-dark)' }} />
          </div>
          <div>
            <p className="text-white font-bold text-base leading-tight tracking-wide">GOMEZ</p>
            <p className="text-xs leading-tight" style={{ color: 'var(--gold)' }}>LAWN & LANDSCAPE</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-white/80">
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <a href="#about" className="hover:text-white transition-colors">About</a>
          <a href="#testimonials" className="hover:text-white transition-colors">Reviews</a>
          <a href="#service-area" className="hover:text-white transition-colors">Service Area</a>
        </div>
        <a
          href="#quote"
          className="btn-gold px-5 py-2.5 rounded-full text-sm font-bold hidden md:inline-block"
        >
          Free Quote
        </a>
        <a
          href="tel:+12091234567"
          className="md:hidden text-white"
        >
          <Phone size={22} />
        </a>
      </nav>

      {/* ── HERO ───────────────────────────────────────────────── */}
      <section
        className="relative min-h-screen flex items-center px-6 md:px-16 overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, var(--green-dark) 0%, #0f2214 40%, #1e4025 100%)',
        }}
      >
        {/* Hero background image - replace with your own lawn/landscape photo */}
        <div
          className="absolute inset-0 opacity-20 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1558904541-efa843a96f01?w=1920&q=80)',
            backgroundBlendMode: 'overlay',
          }}
        />
        {/* Background texture layers */}
        <div className="absolute inset-0 opacity-[0.04]" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
          backgroundSize: '40px 40px',
        }} />
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10"
          style={{ background: 'radial-gradient(ellipse at top right, #3d7a46, transparent 70%)' }} />
        <div className="absolute bottom-0 left-0 w-96 h-96 opacity-10"
          style={{ background: 'radial-gradient(ellipse at bottom left, var(--gold), transparent 70%)' }} />

        <div className="relative z-10 max-w-5xl mx-auto w-full py-24 md:py-32">
          <div className="reveal">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border text-sm font-semibold mb-8"
              style={{ borderColor: 'var(--gold)', color: 'var(--gold)', background: 'rgba(201,168,76,0.1)' }}>
              <Leaf size={14} />
              Serving Modesto & Central Valley Since 2009
            </div>
          </div>

          <h1 className="reveal delay-1 text-5xl md:text-7xl font-bold text-white leading-[1.05] mb-6 tracking-tight">
            Your Property.<br />
            <span className="text-gradient">Our Pride.</span>
          </h1>

          <p className="reveal delay-2 text-lg md:text-xl text-white/75 max-w-xl leading-relaxed mb-10">
            Professional lawn care and landscape services that transform how your home or business looks — and how you feel about coming home.
          </p>

          <div className="reveal delay-3 flex flex-col sm:flex-row gap-4">
            <a href="#quote" className="btn-gold px-8 py-4 rounded-full text-base font-bold inline-flex items-center gap-2 justify-center">
              Get a Free Quote <ArrowRight size={18} />
            </a>
            <a href="tel:+12091234567" className="btn-outline px-8 py-4 rounded-full text-base font-semibold inline-flex items-center gap-2 justify-center">
              <Phone size={18} /> (209) 123-4567
            </a>
          </div>

          {/* Trust badges */}
          <div className="reveal delay-4 flex flex-wrap gap-6 mt-14">
            {['Licensed & Insured', 'Free Estimates', 'Family Owned', '5-Star Rated'].map((badge) => (
              <div key={badge} className="flex items-center gap-2 text-white/70 text-sm">
                <CheckCircle2 size={16} style={{ color: 'var(--gold)' }} />
                {badge}
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-40">
          <div className="w-px h-12 bg-white/50" style={{
            background: 'linear-gradient(to bottom, transparent, white)',
          }} />
        </div>
      </section>

      {/* ── STATS BAR ──────────────────────────────────────────── */}
      <section style={{ background: 'var(--gold)' }} className="py-8 px-6">
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <p className="text-3xl md:text-4xl font-bold" style={{ color: 'var(--green-dark)' }}>{stat.value}</p>
              <p className="text-sm font-semibold mt-1" style={{ color: 'rgba(26,51,32,0.7)' }}>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── SERVICES ───────────────────────────────────────────── */}
      <section id="services" className="py-24 px-6 md:px-12" style={{ background: 'var(--warm-white)' }}>
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="gold-bar mb-5 mx-auto" />
            <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--gold)' }}>What We Do</p>
            <h2 className="text-4xl md:text-5xl font-bold" style={{ color: 'var(--green-dark)' }}>
              Complete Lawn & Landscape<br />Services
            </h2>
            <p className="mt-4 text-lg max-w-xl mx-auto" style={{ color: 'var(--text-muted)' }}>
              From weekly maintenance to full landscape transformations — we handle it all, so you don't have to.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {services.map((svc, i) => (
              <div
                key={svc.title}
                className="group rounded-2xl p-8 border transition-all duration-300 hover:shadow-xl hover:-translate-y-1 cursor-pointer"
                style={{ background: '#fff', borderColor: 'var(--border)' }}
              >
                <div className={`w-14 h-14 rounded-xl ${svc.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                  <svc.icon size={26} style={{ color: 'var(--green-mid)' }} />
                </div>
                <h3 className="text-xl font-bold mb-3" style={{ color: 'var(--green-dark)' }}>{svc.title}</h3>
                <p className="text-sm leading-relaxed mb-4" style={{ color: 'var(--text-body)' }}>{svc.desc}</p>
                <span className="text-sm font-semibold inline-flex items-center gap-1 group-hover:gap-2 transition-all" style={{ color: 'var(--gold)' }}>
                  Learn more <ChevronRight size={14} />
                </span>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a href="#quote" className="btn-primary px-10 py-4 rounded-full text-base font-semibold inline-block">
              Get a Free Quote on Any Service
            </a>
          </div>
        </div>
      </section>

      {/* ── ABOUT / WHY GOMEZ ──────────────────────────────────── */}
      <section id="about" className="py-24 px-6 md:px-12" style={{ background: 'var(--cream)' }}>
        <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <div className="gold-bar mb-5" />
            <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--gold)' }}>Our Story</p>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight mb-6" style={{ color: 'var(--green-dark)' }}>
              Modesto-Born.<br />Family-Operated.
            </h2>
            <p className="leading-relaxed mb-5" style={{ color: 'var(--text-body)' }}>
              Gomez Lawn & Landscape started with a pickup truck, a mower, and a commitment to do the job right every single time. More than 15 years later, that commitment hasn't changed — it's just grown.
            </p>
            <p className="leading-relaxed mb-8" style={{ color: 'var(--text-body)' }}>
              We're not a franchise. We're your neighbors. We know the Central Valley climate, the soil, the seasons — and we bring that local knowledge to every property we maintain.
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                'Fully Licensed & Insured',
                'No Contracts Required',
                'Consistent Crew — Same Team Every Visit',
                'Satisfaction Guaranteed',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-body)' }}>
                  <CheckCircle2 size={17} className="flex-shrink-0 mt-0.5" style={{ color: 'var(--green-mid)' }} />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* About section image - replace with team/equipment photo */}
          <div className="relative">
            <div
              className="rounded-3xl overflow-hidden aspect-[4/5] bg-cover bg-center"
              style={{
                backgroundImage: 'url(https://images.unsplash.com/photo-1584738766473-61c083514bf4?w=800&q=80)',
              }}
            />
            {/* Floating badge */}
            <div
              className="absolute -bottom-6 -left-6 rounded-2xl px-6 py-5 shadow-xl"
              style={{ background: 'var(--gold)' }}
            >
              <p className="text-3xl font-bold" style={{ color: 'var(--green-dark)' }}>15+</p>
              <p className="text-xs font-bold" style={{ color: 'rgba(26,51,32,0.7)' }}>Years Serving<br />the Valley</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ───────────────────────────────────────── */}
      <section id="testimonials" className="py-24 px-6 md:px-12" style={{ background: 'var(--green-dark)' }}>
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-14">
            <div className="gold-bar mb-5 mx-auto" />
            <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--gold)' }}>Reviews</p>
            <h2 className="text-4xl md:text-5xl font-bold text-white">
              What Our Customers Say
            </h2>
            <div className="flex items-center justify-center gap-1 mt-4">
              {[...Array(5)].map((_, idx) => (
                <Star key={idx} size={22} fill="#c9a84c" style={{ color: 'var(--gold)' }} />
              ))}
              <span className="ml-2 text-white/60 text-sm">60+ Five-Star Reviews on Google</span>
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div
                key={t.name}
                className="rounded-2xl p-8"
                style={{ background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.1)' }}
              >
                <div className="flex gap-1 mb-5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={15} fill="#c9a84c" style={{ color: 'var(--gold)' }} />
                  ))}
                </div>
                <p className="text-white/80 leading-relaxed mb-6 italic text-sm">&ldquo;{t.quote}&rdquo;</p>
                <div>
                  <p className="font-bold text-white text-sm">{t.name}</p>
                  <p className="text-xs mt-0.5" style={{ color: 'var(--gold)' }}>{t.location}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICE AREA ───────────────────────────────────────── */}
      <section id="service-area" className="py-20 px-6 md:px-12" style={{ background: 'var(--cream)' }}>
        <div className="max-w-4xl mx-auto text-center">
          <div className="gold-bar mb-5 mx-auto" />
          <p className="text-sm font-bold uppercase tracking-widest mb-3" style={{ color: 'var(--gold)' }}>Where We Work</p>
          <h2 className="text-4xl font-bold mb-4" style={{ color: 'var(--green-dark)' }}>Serving the Central Valley</h2>
          <p className="mb-10 text-lg" style={{ color: 'var(--text-muted)' }}>
            Based in Modesto — available throughout Stanislaus, San Joaquin, and Merced counties.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            {cities.map((city) => (
              <span
                key={city}
                className="px-4 py-2 rounded-full text-sm font-semibold border"
                style={{ borderColor: 'var(--border)', color: 'var(--text-body)', background: '#fff' }}
              >
                <MapPin size={12} className="inline mr-1" style={{ color: 'var(--green-mid)' }} />
                {city}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ── QUOTE CTA ──────────────────────────────────────────── */}
      <section id="quote" className="py-24 px-6 md:px-12" style={{ background: 'var(--warm-white)' }}>
        <div className="max-w-2xl mx-auto text-center">
          <div className="gold-bar mb-5 mx-auto" />
          <h2 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: 'var(--green-dark)' }}>
            Ready for a Yard<br />You&apos;re Proud Of?
          </h2>
          <p className="text-lg mb-10" style={{ color: 'var(--text-muted)' }}>
            Tell us about your property and we&apos;ll get back to you with a free, no-obligation quote within 24 hours.
          </p>

          <form className="text-left space-y-4">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-body)' }}>First Name</label>
                <input
                  type="text"
                  placeholder="John"
                  className="w-full px-4 py-3 rounded-xl border text-sm outline-none transition-all focus:ring-2"
                  style={{ borderColor: 'var(--border)', background: '#fff' }}
                />
              </div>
              <div>
                <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-body)' }}>Last Name</label>
                <input
                  type="text"
                  placeholder="Smith"
                  className="w-full px-4 py-3 rounded-xl border text-sm outline-none"
                  style={{ borderColor: 'var(--border)', background: '#fff' }}
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-body)' }}>Phone Number</label>
              <input
                type="tel"
                placeholder="(209) 555-0123"
                className="w-full px-4 py-3 rounded-xl border text-sm outline-none"
                style={{ borderColor: 'var(--border)', background: '#fff' }}
              />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-body)' }}>Service Needed</label>
              <select
                className="w-full px-4 py-3 rounded-xl border text-sm outline-none"
                style={{ borderColor: 'var(--border)', background: '#fff', color: 'var(--text-body)' }}
              >
                <option value="">Select a service...</option>
                <option>Lawn Maintenance</option>
                <option>Landscape Design</option>
                <option>Irrigation</option>
                <option>Seasonal Cleanup</option>
                <option>Tree & Shrub Care</option>
                <option>Hardscaping</option>
                <option>Multiple Services</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-semibold mb-1.5" style={{ color: 'var(--text-body)' }}>Tell Us About Your Property</label>
              <textarea
                rows={4}
                placeholder="Describe your yard, what you're looking for, and any specific needs..."
                className="w-full px-4 py-3 rounded-xl border text-sm outline-none resize-none"
                style={{ borderColor: 'var(--border)', background: '#fff' }}
              />
            </div>
            <button
              type="submit"
              className="btn-gold w-full py-4 rounded-xl text-base font-bold flex items-center justify-center gap-2"
            >
              Request My Free Quote <ArrowRight size={18} />
            </button>
            <p className="text-xs text-center" style={{ color: 'var(--text-muted)' }}>
              No commitment required. We respond within 24 hours.
            </p>
          </form>
        </div>
      </section>

      {/* ── FOOTER ─────────────────────────────────────────────── */}
      <footer style={{ background: 'var(--green-dark)' }} className="py-12 px-6 md:px-12">
        <div className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row items-start justify-between gap-10 pb-10 border-b" style={{ borderColor: 'rgba(255,255,255,0.1)' }}>
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ background: 'var(--gold)' }}>
                  <Leaf size={18} style={{ color: 'var(--green-dark)' }} />
                </div>
                <div>
                  <p className="text-white font-bold leading-tight">GOMEZ LAWN & LANDSCAPE</p>
                  <p className="text-xs" style={{ color: 'var(--gold)' }}>Modesto, CA</p>
                </div>
              </div>
              <p className="text-white/50 text-sm max-w-xs leading-relaxed">
                Professional lawn care and landscape services serving Modesto and the Central Valley since 2009.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-10 text-sm">
              <div>
                <p className="font-bold text-white mb-4">Services</p>
                <ul className="space-y-2 text-white/55">
                  {['Lawn Maintenance', 'Landscape Design', 'Irrigation', 'Seasonal Cleanup', 'Tree & Shrub Care', 'Hardscaping'].map(s => (
                    <li key={s} className="hover:text-white cursor-pointer transition-colors">{s}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-bold text-white mb-4">Contact</p>
                <ul className="space-y-3 text-white/55 text-sm">
                  <li className="flex items-center gap-2"><Phone size={14} /> (209) 123-4567</li>
                  <li className="flex items-center gap-2"><Mail size={14} /> info@gomezlawn.com</li>
                  <li className="flex items-start gap-2"><MapPin size={14} className="flex-shrink-0 mt-0.5" /> Modesto, CA 95350</li>
                </ul>
              </div>
            </div>
          </div>
          <div className="pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-white/30 text-xs">© 2026 Gomez Lawn & Landscape. All rights reserved.</p>
            <p className="text-white/20 text-xs">Site by Rojas Photography</p>
          </div>
        </div>
      </footer>

    </div>
  );
}

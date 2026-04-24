'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  Dumbbell, 
  Activity, 
  Users, 
  Target, 
  Shield, 
  Zap, 
  Award, 
  CheckCheck, 
  ArrowRight, 
  Loader2, 
  ImageOff, 
  Menu, 
  X, 
  Instagram, 
  Mail, 
  MapPin, 
  Phone,
  Clock,
  HeartPulse
} from 'lucide-react';

// DESIGN DECISIONS:
// Layout Energy: bold
// Depth Treatment: layered
// Divider Style: D-STAT
// Typography Personality: oversized

const brand = {
  name: "City De Fitness Int'l",
  tagline: "Strength Meets Precision",
  description: "Uyo's elite fitness destination specializing in high-performance training, martial arts mastery, and holistic physical recovery.",
  industry: "fitness",
  region: "nigeria",
  currency: "₦"
};

const contact = {
  instagram: "citydefitness",
  address: "78 Beneth Bassey, Ewet Housing Estate, Uyo Obio, Akwa Ibom, Nigeria",
  email: "info@citydefitness.com",
  phone: "+234 812 345 6789" // Fallback example
};

const IMAGES = {
  hero: "https://images.unsplash.com/photo-1697566875313-8e6a88bf1a47?q=80&w=1920",
  products: [
    "https://images.unsplash.com/photo-1620123646283-8dc530a29cce?q=80&w=1080",
    "https://images.unsplash.com/photo-1644594570285-32c5e1378565?q=80&w=1080",
    "https://images.unsplash.com/photo-1644594570344-4b19e99d85c9?q=80&w=1080",
    "https://images.unsplash.com/photo-1542937307-2d46ff7444a1?q=80&w=1080"
  ]
};

const products = [
  { name: "Elite Personal Training", description: "One-on-one sessions tailored to your physiological limits and strength goals.", price: "₦25,000" },
  { name: "Martial Arts Academy", description: "Discipline and technique across various combat styles including Kickboxing and MMA.", price: "₦15,000" },
  { name: "Deep Tissue Massage", description: "Professional sports recovery and massage therapy for peak muscular performance.", price: "₦20,000" },
  { name: "Fitness Modelling Prep", description: "Specialized coaching for physique sculpting and stage presentation excellence.", price: "₦50,000" }
];

const team = [
  { name: "Coach City", role: "Lead Instructor", bio: "Expert in Martial Arts, Weightloss, and Business Administration." },
  { name: "Blessing Bassey", role: "Fitness Modelling Coach", bio: "Physique specialist helping athletes achieve stage-ready aesthetics." }
];

const stats = [
  { number: '12', label: 'EXPERT COACHES', icon: Users },
  { number: '1.2k', label: 'ACTIVE MEMBERS', icon: Activity },
  { number: '15', label: 'PROGRAMS', icon: Award },
  { number: '5', label: 'DISCIPLINES', icon: Target }
];

const testimonials = [
  { name: "Emeka Uzor", text: "The atmosphere here is electric. Coach City transformed my approach to martial arts in just three months.", role: "Member since 2022" },
  { name: "Aniefiok Akpan", text: "Best recovery sessions in Akwa Ibom. The massage therapy is indispensable for my heavy lifting routine.", role: "Athlete" }
];

// Hooks
const useScrollReveal = (threshold = 0.15) => {
  const ref = useRef<HTMLElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);
  return { ref, isVisible };
};

function SafeImage({ src, alt, fill, width, height, className, priority }: any) {
  const [error, setError] = useState(false);
  if (error) {
    return (
      <div className={`flex items-center justify-center bg-zinc-900 ${className}`}>
        <ImageOff size={28} className="text-white/10" />
      </div>
    );
  }
  return (
    <Image 
      src={src} alt={alt} fill={fill} 
      width={!fill ? (width ?? 800) : undefined} 
      height={!fill ? (height ?? 600) : undefined} 
      className={className} priority={priority} 
      onError={() => setError(true)} 
    />
  );
}

// Components
const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-secondary/95 backdrop-blur-md py-3 shadow-2xl border-b border-primary/20' : 'bg-transparent py-6'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <a href="#home" className="text-2xl font-heading font-black tracking-tighter flex items-center gap-2">
          <span className="bg-primary text-white px-2 py-0.5 sharp-edge">CITY DE</span>
          <span className="text-white hidden sm:inline">FITNESS</span>
        </a>

        <div className="hidden md:flex items-center gap-8">
          {['SERVICES', 'TRAINERS', 'STORY', 'JOIN'].map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-xs font-bold tracking-[0.2em] hover:text-primary transition-colors">{link}</a>
          ))}
          <a href="#contact" className="bg-primary text-white px-6 py-2.5 font-bold text-xs tracking-widest sharp-edge hover:bg-white hover:text-primary transition-all">
            GET STARTED
          </a>
        </div>

        <button className="md:hidden text-white" onClick={() => setMobileOpen(true)}>
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Menu */}
      <div className={`fixed inset-0 bg-secondary z-[60] transition-transform duration-500 flex flex-col p-8 ${mobileOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <button className="self-end text-white mb-12" onClick={() => setMobileOpen(false)}>
          <X size={32} />
        </button>
        <div className="flex flex-col gap-8">
          {['SERVICES', 'TRAINERS', 'STORY', 'JOIN'].map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} onClick={() => setMobileOpen(false)} className="text-4xl font-heading font-bold">{link}</a>
          ))}
          <a href="#contact" onClick={() => setMobileOpen(false)} className="bg-primary text-white px-8 py-4 font-bold text-lg sharp-edge mt-4 text-center">
            GET STARTED
          </a>
        </div>
      </div>
    </nav>
  );
};

const ContactForm = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSent(true); }, 1500);
  };

  if (sent) {
    return (
      <div className="bg-zinc-900/50 p-12 border border-white/10 sharp-edge text-center animate-scaleIn">
        <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCheck size={32} className="text-primary" />
        </div>
        <h3 className="text-3xl font-heading font-bold mb-4">Message Logged</h3>
        <p className="text-white/60">No long talk, just results. We will get back to you shortly.</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input 
          type="text" placeholder="FULL NAME" required 
          className="bg-white/5 border border-white/10 sharp-edge px-5 py-4 text-sm outline-none focus:border-primary transition-colors w-full"
          value={form.name} onChange={e => setForm({...form, name: e.target.value})}
        />
        <input 
          type="email" placeholder="EMAIL ADDRESS" required 
          className="bg-white/5 border border-white/10 sharp-edge px-5 py-4 text-sm outline-none focus:border-primary transition-colors w-full"
          value={form.email} onChange={e => setForm({...form, email: e.target.value})}
        />
      </div>
      <input 
        type="tel" placeholder="PHONE NUMBER (OPTIONAL)" 
        className="bg-white/5 border border-white/10 sharp-edge px-5 py-4 text-sm outline-none focus:border-primary transition-colors w-full"
        value={form.phone} onChange={e => setForm({...form, phone: e.target.value})}
      />
      <textarea 
        rows={4} placeholder="HOW CAN WE HELP YOU?" required 
        className="bg-white/5 border border-white/10 sharp-edge px-5 py-4 text-sm outline-none focus:border-primary transition-colors w-full resize-none"
        value={form.message} onChange={e => setForm({...form, message: e.target.value})}
      />
      <button 
        type="submit" disabled={loading}
        className="w-full bg-primary text-white py-5 sharp-edge font-bold tracking-widest hover:brightness-110 transition-all flex justify-center items-center gap-3"
      >
        {loading ? <Loader2 className="animate-spin" /> : <>ENLIST NOW <ArrowRight size={18} /></>}
      </button>
    </form>
  );
};

export default function Page() {
  const heroReveal = useScrollReveal();
  const productsReveal = useScrollReveal();
  const teamReveal = useScrollReveal();
  const aboutReveal = useScrollReveal();
  const testimonialsReveal = useScrollReveal();
  const contactReveal = useScrollReveal();

  return (
    <main className="relative overflow-hidden">
      <Navbar />

      {/* HERO SECTION (HR-B + Angled Modification) */}
      <section id="home" className="min-h-screen relative flex items-center px-6 overflow-hidden pt-20">
        <div className="absolute inset-0 z-0">
          <SafeImage src={IMAGES.hero} alt="City De Fitness Hero" fill className="object-cover opacity-60" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary via-secondary/70 to-transparent" />
          <div className="absolute inset-0 bg-secondary/30 mix-blend-multiply" />
        </div>
        
        <div className={`relative z-10 max-w-7xl mx-auto w-full transition-all duration-1000 ${heroReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`} ref={heroReveal.ref}>
          <div className="max-w-4xl">
            <span className="text-primary font-bold tracking-[0.4em] text-sm mb-4 block">STRENGTH MEETS PRECISION</span>
            <h1 className="text-[12vw] md:text-[8rem] font-black leading-[0.85] tracking-tighter mb-8 italic">
              REDEFINE<br/>YOUR LIMITS
            </h1>
            <p className="text-white/60 text-lg md:text-2xl max-w-2xl leading-relaxed mb-10 font-medium">
              Experience precision coaching and elite strength training at Uyo&apos;s premier wellness center. 500+ Posts | 10k+ Followers | 8+ Years Active.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a href="#contact" className="bg-primary text-white px-10 py-5 font-black text-xl tracking-widest sharp-edge hover:scale-105 transition-all shadow-[8px_8px_0px_#f5f5f520]">
                JOIN THE ACADEMY
              </a>
              <a href="#services" className="border border-white/20 text-white px-10 py-5 font-bold text-xl sharp-edge hover:bg-white/5 transition-all">
                EXPLORE DISCIPLINES
              </a>
            </div>
          </div>
        </div>
        
        {/* Angled split element */}
        <div className="absolute bottom-0 right-0 w-full h-[15vh] bg-secondary clip-hero z-20" />
      </section>

      {/* PRODUCTS SECTION (P-ASYMMETRIC) */}
      <section id="services" className="py-32 px-6 bg-secondary relative">
        <div className="max-w-7xl mx-auto" ref={productsReveal.ref}>
          <div className={`flex flex-col md:flex-row items-end justify-between mb-20 transition-all duration-700 ${productsReveal.isVisible ? 'opacity-100' : 'opacity-0'}`}>
            <div>
              <h2 className="text-6xl md:text-8xl font-black italic mb-2">OUR DISCIPLINES</h2>
              <div className="w-32 h-2 bg-primary mt-4" />
            </div>
            <p className="text-white/40 font-bold tracking-widest mt-8 md:mt-0 uppercase">Professional Fitness Services</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className={`md:col-span-7 group relative overflow-hidden h-[500px] border border-white/10 transition-all duration-700 delay-100 ${productsReveal.isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
              <SafeImage src={IMAGES.products[0]} alt={products[0].name} fill className="object-cover group-hover:scale-110 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-secondary via-transparent to-transparent opacity-90" />
              <div className="absolute bottom-0 p-10 w-full">
                <span className="text-primary font-black text-4xl mb-4 block">{products[0].price}</span>
                <h3 className="text-4xl font-bold mb-4">{products[0].name}</h3>
                <p className="text-white/60 text-lg max-w-md">{products[0].description}</p>
                <a href="#contact" className="mt-8 inline-flex items-center gap-3 text-primary font-bold hover:gap-5 transition-all">ENLIST TODAY <ArrowRight /></a>
              </div>
            </div>

            <div className="md:col-span-5 flex flex-col gap-6">
              {products.slice(1, 3).map((p, i) => (
                <div key={i} className={`relative flex-1 group overflow-hidden border border-white/10 transition-all duration-700 ${isVisible(productsReveal.isVisible, 200 + i*100)}`}>
                  <SafeImage src={IMAGES.products[i+1]} alt={p.name} fill className="object-cover opacity-40 group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-secondary/60 group-hover:bg-secondary/40 transition-colors" />
                  <div className="relative p-8 h-full flex flex-col justify-end">
                    <h3 className="text-2xl font-bold mb-2">{p.name}</h3>
                    <p className="text-white/50 text-sm mb-4">{p.description}</p>
                    <span className="text-primary font-black text-xl">{p.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* TEAM SECTION (BONUS) */}
      <section id="trainers" className="py-32 px-6 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto" ref={teamReveal.ref}>
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-black">ELITE TRAINERS</h2>
            <p className="text-primary font-bold tracking-[0.4em] mt-4">THE MASTERS BEHIND THE PRECISION</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            {team.map((m, i) => (
              <div key={i} 
                style={{ transitionDelay: `${i * 120}ms` }}
                className={`group p-10 bg-white/5 border-l-4 border-primary sharp-edge hover:bg-white/10 transition-all duration-500 ${teamReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              >
                <div className="flex items-center gap-6 mb-8">
                  <div className="w-20 h-20 bg-primary flex items-center justify-center text-white font-black text-4xl sharp-edge">
                    {m.name.charAt(0)}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{m.name}</h3>
                    <p className="text-primary font-bold text-xs tracking-widest">{m.role}</p>
                  </div>
                </div>
                <p className="text-white/50 leading-relaxed italic">&ldquo;{m.bio}&rdquo;</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* D-STAT DIVIDER (ABOUT STATS) */}
      <section id="story" className="bg-primary py-16">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center" ref={aboutReveal.ref}>
          {stats.map((s, i) => (
            <div key={i} 
              style={{ transitionDelay: `${i * 150}ms` }}
              className={`transition-all duration-1000 ${aboutReveal.isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
              <p className="text-5xl md:text-7xl font-black text-white tracking-tighter">{s.number}</p>
              <p className="text-white/70 text-xs md:text-sm font-bold uppercase tracking-[0.2em] mt-2">{s.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT DESCRIPTION */}
      <section className="py-32 px-6 bg-secondary">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-black mb-8 italic">STRENGTH MEETS PRECISION</h2>
          <p className="text-xl md:text-2xl text-white/60 leading-relaxed">
            {brand.description} City De Fitness Int&apos;l is more than a gym; it&apos;s a high-performance lab where we sculpt the best versions of our members. Our expertise spans from intensive martial arts instruction to therapeutic recovery.
          </p>
        </div>
      </section>

      {/* TESTIMONIALS (T-SPOTLIGHT) */}
      <section className="py-32 px-6 bg-[#0a0a0a]">
        <div className="max-w-4xl mx-auto" ref={testimonialsReveal.ref}>
          <h2 className="text-5xl md:text-7xl font-black text-center mb-20 italic">ACADEMY VOICES</h2>
          <div className="space-y-8">
            {testimonials.map((t, i) => (
              <div key={i} 
                style={{ transitionDelay: `${i * 80}ms` }}
                className={`relative p-12 bg-white/5 border border-white/10 sharp-edge transition-all duration-700 ${testimonialsReveal.isVisible ? 'opacity-100 blur-0' : 'opacity-0 blur-sm'}`}
              >
                <div className="absolute -top-6 left-12 w-12 h-12 bg-primary flex items-center justify-center text-white text-3xl font-black">&ldquo;</div>
                <p className="text-2xl md:text-3xl text-white/80 font-medium leading-relaxed mb-8 italic">
                  {t.text}
                </p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-white/10 sharp-edge flex items-center justify-center text-primary font-black">CF</div>
                  <div>
                    <p className="font-bold text-lg">{t.name}</p>
                    <p className="text-primary text-xs font-bold tracking-widest">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT SECTION (C4) */}
      <section id="join" className={`py-32 px-6 bg-primary transition-all duration-700 ${contactReveal.isVisible ? 'opacity-100 skew-y-0' : 'opacity-0 skew-y-1'}`} ref={contactReveal.ref}>
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div>
            <h2 className="text-[10vw] md:text-[7vw] font-black text-secondary leading-[0.8] mb-12 italic">
              SEND A<br/>MESSAGE
            </h2>
            <div className="space-y-8 border-l-8 border-secondary/20 pl-8">
              <div className="flex items-start gap-4">
                <MapPin className="text-secondary shrink-0" size={24} />
                <p className="text-secondary font-black text-xl leading-tight">{contact.address}</p>
              </div>
              <div className="flex items-center gap-4">
                <Instagram className="text-secondary" size={24} />
                <p className="text-secondary font-black text-xl uppercase tracking-widest">@{contact.instagram}</p>
              </div>
              <div className="flex items-center gap-4">
                <Mail className="text-secondary" size={24} />
                <p className="text-secondary font-black text-xl">{contact.email}</p>
              </div>
            </div>
          </div>
          <div className="relative z-10 bg-secondary p-8 md:p-12 sharp-edge shadow-2xl">
            <ContactForm />
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-secondary pt-24 pb-12 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16 mb-20">
          <div className="md:col-span-1">
            <a href="#home" className="text-3xl font-heading font-black tracking-tighter flex items-center gap-2 mb-8">
              <span className="bg-primary text-white px-2 py-0.5 sharp-edge">CITY DE</span>
              <span className="text-white">FITNESS</span>
            </a>
            <p className="text-white/40 max-w-xs leading-relaxed font-medium">
              Uyo&apos;s elite fitness destination. No long talk, just results. Redefining human limits through precision training and martial discipline.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-8 md:col-span-2">
            <div>
              <h4 className="text-primary font-bold tracking-widest text-sm mb-6">EXPLORE</h4>
              <ul className="space-y-4 text-white/60 font-bold text-sm">
                <li><a href="#services" className="hover:text-white transition-colors">DISCIPLINES</a></li>
                <li><a href="#trainers" className="hover:text-white transition-colors">THE TEAM</a></li>
                <li><a href="#story" className="hover:text-white transition-colors">STORY</a></li>
                <li><a href="#join" className="hover:text-white transition-colors">ACADEMY PASS</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-primary font-bold tracking-widest text-sm mb-6">HOURS</h4>
              <ul className="space-y-4 text-white/60 font-bold text-sm uppercase">
                <li>MON - FRI: 06:00 - 21:00</li>
                <li>SATURDAY: 07:00 - 18:00</li>
                <li>SUNDAY: RECOVERY DAY</li>
              </ul>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/20 text-xs font-bold tracking-widest">
            &copy; {new Date().getFullYear()} CITY DE FITNESS INT&apos;L. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-white/20 text-xs font-bold tracking-widest">
            <a href="#" className="hover:text-primary transition-colors">PRIVACY</a>
            <a href="#" className="hover:text-primary transition-colors">TERMS</a>
            <a href="#" className="hover:text-primary transition-colors">UYO, NIGERIA</a>
          </div>
        </div>
      </footer>
    </main>
  );
}

// Utility to handle visibility delay
function isVisible(visible: boolean, delay: number) {
  return visible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-8 scale-95';
}
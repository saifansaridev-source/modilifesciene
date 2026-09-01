import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  CheckCircle, Leaf, Shield, Award, ArrowRight, Star,
  Package, Zap, HeartHandshake, Globe, Microscope, Users,
  Factory, ChevronRight, Pill, Syringe, FlaskConical, Droplets
} from 'lucide-react';

/* ─────────── DATA ─────────── */
const STATS = [
  { value: 2026, suffix: "", label: "Founded in Rajasthan" },
  { value: 33, suffix: "+", label: "Product Formulations" },
  { value: 7, suffix: "+", label: "Dosage Categories" },
  { value: 100, suffix: "%", label: "Quality Tested" },
];

const HERO_TRUST_CARDS = [
  { label: "GMP-Certified Sourcing", sub: "Partner Manufacturing Standards", icon: Shield },
  { label: "ISO Quality Standards", sub: "Verified Partner Compliance", icon: Award },
  { label: "33+ Formulations", sub: "Across 7 Dosage Categories", icon: Package },
];

const TRUST_BADGES = [
  { icon: Shield, label: "GMP-Certified Partner Network" },
  { icon: Globe, label: "Pan-India & Export Supply" },
  { icon: CheckCircle, label: "Full Regulatory Compliance" },
  { icon: HeartHandshake, label: "Dedicated Quality Team" },
];

// Color assignments rotating strictly through brand palette: navy, skyblue, green, red
const WHY_US = [
  { icon: Shield, title: "Quality Assurance", desc: "Products sourced exclusively from GMP & ISO certified manufacturers with rigorous multi-stage quality verification.", colorBg: "bg-[#EEF0FB]", colorText: "text-[#2E3092]" },
  { icon: Globe, title: "Pan-India Distribution", desc: "Nationwide logistics network covering all major pharmaceutical markets.", colorBg: "bg-[#E8F6FC]", colorText: "text-[#29ABE2]" },
  { icon: Microscope, title: "Expert QC Team", desc: "Qualified pharmacists and analytical specialists ensuring strict batch standards.", colorBg: "bg-[#EDF8EE]", colorText: "text-[#39B54A]" },
  { icon: HeartHandshake, title: "Ethical Sourcing", desc: "No shortcuts — authentic ingredient sourcing, verified manufacturers, and honest labelling at every step.", colorBg: "bg-[#FDF0F1]", colorText: "text-[#ED1C24]" },
  { icon: Zap, title: "Regulatory Compliance", desc: "Full compliance with CDSCO, IP standards, and state drug authority norms.", colorBg: "bg-[#EEF0FB]", colorText: "text-[#2E3092]" },
  { icon: Users, title: "Client-First Support", desc: "Dedicated account management for wholesale partners and institutional buyers.", colorBg: "bg-[#EDF8EE]", colorText: "text-[#39B54A]" },
];

const CATEGORIES = [
  { name: "Tablets", desc: "Solid oral dosage forms", icon: Pill, solid: true },
  { name: "Syrups & Suspensions", desc: "Liquid paediatric & adult doses", icon: FlaskConical, solid: false },
  { name: "Injections", desc: "Parenteral preparations", icon: Syringe, solid: true },
  { name: "Capsules", desc: "Soft & hard gelatin capsules", icon: Package, solid: false },
  { name: "Dry Syrup", desc: "Reconstitutable paediatric doses", icon: Droplets, solid: true },
  { name: "Gel & Ointment", desc: "Topical formulations", icon: Leaf, solid: false },
  { name: "Oral Solution / Nano Shot", desc: "High-bioavailability nano-emulsions", icon: Zap, solid: true },
];

const PROCESS = [
  { step: "Partner Selection", icon: Shield },
  { step: "Sourcing", icon: Leaf },
  { step: "QC Testing", icon: Microscope },
  { step: "Verification", icon: CheckCircle },
  { step: "Packaging", icon: Package },
  { step: "Distribution", icon: Globe },
];

/* ─────────── COUNTER COMPONENT ─────────── */
function StatCounter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const [count, setCount] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);

  return (
    <motion.div
      className="text-center"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      onViewportEnter={() => {
        if (!hasAnimated) {
          setHasAnimated(true);
          const start = Date.now();
          const duration = 1800;
          const tick = () => {
            const progress = Math.min((Date.now() - start) / duration, 1);
            setCount(Math.floor(progress * value));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      }}
    >
      <p className="text-4xl md:text-5xl font-black text-white leading-none mb-1">
        <span>{hasAnimated ? count : value}</span><span className="text-[#29ABE2]">{suffix}</span>
      </p>
      <p className="text-sm text-slate-300 font-medium">{label}</p>
    </motion.div>
  );
}

export default function Home() {
  return (
    <div className="bg-slate-50 overflow-x-hidden">

      {/* ═══ 1. HERO ═══ */}
      <section className="relative min-h-[100svh] md:min-h-[92vh] flex items-center overflow-hidden bg-[#12133D]">
        {/* Background image — left side gradient cover */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="absolute inset-0 z-0"
        >
          <img
            src="/images/hero.jpg"
            alt="MODI LIFESCIENCE Pharmaceutical Sourcing & Distribution"
            className="w-full h-full object-cover object-center"
          />
          {/* Brand Navy -> Sky Blue Diagonal Overlay */}
          <div 
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(135deg, rgba(30,32,101,0.95) 0%, rgba(46,48,146,0.88) 50%, rgba(41,171,226,0.45) 100%)'
            }}
          />
        </motion.div>

        {/* Ambient floating blobs */}
        <motion.div
          animate={{ x: [0, 18, 0], y: [0, -20, 0] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/3 right-1/4 w-80 h-80 bg-[#29ABE2]/10 rounded-full blur-3xl pointer-events-none z-0"
        />

        <div className="container mx-auto px-4 md:px-8 z-10 relative max-w-7xl py-20 md:py-0">
          <div className="grid lg:grid-cols-2 gap-10 items-center min-h-[100svh] md:min-h-[92vh]">

            {/* ── LEFT COLUMN: Text content ── */}
            <div className="text-white space-y-5 md:space-y-7 pt-8 pb-6 lg:py-0">
              {/* Pill badge */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <span className="inline-flex items-center gap-1.5 py-1.5 px-4 rounded-full bg-[#39B54A]/20 border border-[#39B54A]/40 text-[#52C762] text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
                  <Leaf className="w-3.5 h-3.5 text-[#39B54A]" /> Allopathic, Herbal & Ayurvedic Medicines
                </span>
              </motion.div>

              {/* Headline */}
              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.2 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-[1.08] tracking-tight"
              >
                Authentic Medicine<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#29ABE2] to-[#39B54A]">
                  Quality
                </span>{' '}
                Sourcing.
              </motion.h1>

              {/* Subtext */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.32 }}
                className="text-base md:text-lg text-slate-200 leading-relaxed max-w-xl"
              >
                MODI LIFESCIENCE PRIVATE LIMITED is a trusted sourcing and marketing company for authentic Allopathic, Herbal, and Ayurvedic medicines, partnering exclusively with GMP-certified manufacturing units. Trusted by distributors and healthcare providers across India.
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.42 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link
                  to="/products"
                  className="inline-flex items-center justify-center gap-2 bg-[#ED1C24] hover:bg-[#C41219] text-white px-8 py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-[#ED1C24]/30 text-sm"
                >
                  Browse Our Products <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white px-8 py-3.5 rounded-xl font-semibold transition-all backdrop-blur-sm text-sm"
                >
                  Partner With Us
                </Link>
              </motion.div>

              {/* Trust badge row */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.54 }}
                className="flex flex-wrap gap-2 pt-1"
              >
                {TRUST_BADGES.map((badge, i) => {
                  const Icon = badge.icon;
                  return (
                    <div
                      key={i}
                      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm"
                    >
                      <Icon className="w-3 h-3 text-[#29ABE2] flex-shrink-0" />
                      <span className="text-[11px] sm:text-xs font-semibold text-white/90">{badge.label}</span>
                    </div>
                  );
                })}
              </motion.div>
            </div>

            {/* ── RIGHT COLUMN: Image + floating stat cards ── */}
            <div className="relative hidden lg:flex items-center justify-center">
              {/* Partner Facility photo frame */}
              <motion.div
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
                className="relative w-full max-w-lg"
              >
                <div className="rounded-3xl overflow-hidden shadow-2xl border-2 border-white/10 aspect-[4/5]">
                  <img
                    src="/images/manufacturing.jpg"
                    alt="GMP-Certified Partner Manufacturing Facility"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12133D]/70 via-transparent to-transparent" />
                </div>

                {/* Floating "2026 Founded" badge at bottom-left */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md px-5 py-3 rounded-2xl border border-white shadow-xl text-slate-900"
                >
                  <div className="text-2xl font-black text-[#2E3092]">2026</div>
                  <div className="text-xs text-slate-600 font-semibold">Established in Rajasthan</div>
                </motion.div>
              </motion.div>

              {/* Floating stat/trust cards */}
              <div className="absolute -right-4 top-1/2 -translate-y-1/2 flex flex-col gap-4">
                {HERO_TRUST_CARDS.map((card, i) => {
                  const Icon = card.icon;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.5 + i * 0.15 }}
                    >
                      <motion.div
                        animate={{ y: [0, i % 2 === 0 ? -4 : 4, 0] }}
                        transition={{ duration: 3.5 + i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
                        className="bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3 shadow-xl border border-slate-100 flex items-center gap-3 min-w-[200px]"
                      >
                        <div className="w-9 h-9 rounded-xl bg-[#2E3092] text-white flex items-center justify-center flex-shrink-0">
                          <Icon className="w-4.5 h-4.5 text-[#29ABE2]" />
                        </div>
                        <div>
                          <p className="text-xs font-bold text-slate-900 leading-tight">{card.label}</p>
                          <p className="text-xs text-slate-500 leading-tight">{card.sub}</p>
                        </div>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ 2. STATS BAR ═══ */}
      <section className="py-10 md:py-14 bg-gradient-to-r from-[#2E3092] via-[#24267A] to-[#1E2065] relative overflow-hidden text-white">
        <div className="absolute inset-0 opacity-5 pointer-events-none">
          <img src="/images/lab.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 max-w-5xl relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
            {STATS.map((s, i) => (
              <StatCounter key={i} value={s.value} suffix={s.suffix} label={s.label} />
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 3. PRODUCT CATEGORIES ═══ */}
      <section className="py-14 md:py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-14">
            <span className="text-xs font-bold text-[#39B54A] uppercase tracking-widest bg-[#EDF8EE] px-3.5 py-1 rounded-full border border-[#39B54A]/30 mb-3 inline-block">
              Our Product Range
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
              Product Categories
            </h2>
            <p className="text-slate-600 mt-2 max-w-xl mx-auto">
              Seven dosage form categories sourced from audited GMP-certified manufacturing units
            </p>
          </div>

          {/* Icon-tile grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4 mb-8">
            {CATEGORIES.map((cat, i) => {
              const Icon = cat.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.38, delay: i * 0.05 }}
                  whileHover={{ scale: 1.04, y: -4 }}
                >
                  <Link
                    to="/products"
                    className={`flex flex-col items-center justify-center gap-2 md:gap-3 p-4 md:p-6 rounded-2xl border-2 text-center cursor-pointer transition-all shadow-sm hover:shadow-xl group ${
                      cat.solid
                        ? 'bg-[#2E3092] border-[#2E3092] text-white hover:bg-[#1F2066] hover:border-[#1F2066]'
                        : 'bg-white border-slate-200 text-[#2E3092] hover:border-[#29ABE2]'
                    }`}
                  >
                    <div className={`w-10 h-10 md:w-14 md:h-14 rounded-xl flex items-center justify-center transition-colors ${
                      cat.solid
                        ? 'bg-white/15 group-hover:bg-white/25'
                        : 'bg-[#EEF0FB] group-hover:bg-[#E8F6FC]'
                    }`}>
                      <Icon className={`w-5 h-5 md:w-7 md:h-7 ${cat.solid ? 'text-[#29ABE2]' : 'text-[#2E3092]'}`} />
                    </div>
                    <div>
                      <p className={`font-bold text-xs md:text-sm leading-tight ${cat.solid ? 'text-white' : 'text-slate-900'}`}>
                        {cat.name}
                      </p>
                      <p className={`text-[10px] md:text-xs mt-0.5 leading-tight ${cat.solid ? 'text-slate-200' : 'text-slate-500'}`}>
                        {cat.desc}
                      </p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>

          <div className="text-center">
            <Link
              to="/products"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-[#ED1C24] hover:bg-[#C41219] text-white font-bold rounded-xl shadow-md shadow-[#ED1C24]/25 transition-all text-sm"
            >
              View All 33 Products <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* ═══ 4. WHY CHOOSE US ═══ */}
      <section className="py-14 md:py-20 bg-slate-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-10 md:gap-12 items-center">

            {/* Left: Image + Commitment callout card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="lg:w-1/2 relative"
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl">
                <img
                  src="/images/manufacturing.jpg"
                  alt="MODI LIFESCIENCE Partner Infrastructure"
                  className="w-full h-[460px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#12133D]/60 to-transparent rounded-3xl" />
              </div>

              {/* Overlapping "Our Commitment" callout card */}
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute -bottom-6 -right-4 bg-gradient-to-br from-[#39B54A] to-[#2B8C39] text-white p-5 rounded-2xl shadow-2xl max-w-[200px] z-10"
              >
                <div className="w-8 h-8 rounded-xl bg-white/20 flex items-center justify-center mb-2">
                  <HeartHandshake className="w-4 h-4" />
                </div>
                <p className="font-extrabold text-sm leading-tight">Our Commitment</p>
                <p className="text-xs text-sky-100 mt-1 leading-relaxed">Quality without compromise, at every stage of sourcing and supply.</p>
              </motion.div>
            </motion.div>

            {/* Right: Checklist content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="lg:w-1/2 pt-4 lg:pt-0"
            >
              <span className="text-xs font-bold text-[#2E3092] uppercase tracking-widest bg-[#EEF0FB] px-3.5 py-1 rounded-full border border-[#2E3092]/20 mb-4 inline-block">
                Our Differentiators
              </span>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4 leading-tight">
                Why Choose MODI LIFESCIENCE?
              </h2>
              <p className="text-slate-600 mb-8 leading-relaxed">
                We combine pharmaceutical-grade sourcing rigor with the therapeutic depth of Allopathic, Herbal, and Ayurvedic medicines — giving you a trusted partner for distribution and institutional supply.
              </p>

              <div className="space-y-4">
                {WHY_US.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.15 }}
                      transition={{ duration: 0.4, delay: i * 0.07 }}
                      className="flex items-start gap-4"
                    >
                      <div className={`w-10 h-10 rounded-xl ${item.colorBg} ${item.colorText} flex items-center justify-center flex-shrink-0 mt-0.5`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h3 className="font-bold text-slate-900 text-sm mb-0.5">{item.title}</h3>
                        <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mt-8">
                <Link to="/about" className="inline-flex items-center text-[#2E3092] font-bold hover:text-[#1F2066] text-sm">
                  Learn More About Us <ArrowRight className="w-4 h-4 ml-1.5" />
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ 5. ABOUT COMPANY BLURB ═══ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="lg:w-1/2 relative overflow-hidden rounded-3xl shadow-2xl"
            >
              <img src="/images/lab.jpg" alt="Quality Control Laboratory" className="w-full h-[420px] object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[#2E3092]/60 to-transparent" />
              <motion.div
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md px-5 py-3 rounded-2xl border border-white shadow-lg text-slate-900"
              >
                <div className="text-xl font-black text-[#2E3092]">GMP & ISO Partners</div>
                <div className="text-xs text-slate-600 font-semibold">Strict Quality Standards</div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="lg:w-1/2"
            >
              <span className="text-xs font-bold text-[#39B54A] uppercase tracking-widest bg-[#EDF8EE] px-3.5 py-1 rounded-full border border-[#39B54A]/30 mb-4 inline-block">
                About Our Company
              </span>
              <h3 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-6 leading-tight">
                Pioneering the Future of Natural & Allopathic Medicine Sourcing
              </h3>
              <p className="text-slate-600 mb-6 leading-relaxed">
                MODI LIFESCIENCE PRIVATE LIMITED combines centuries-old traditional Ayurvedic wisdom with modern pharmaceutical distribution excellence, sourcing highly effective, safe, and authentic healthcare solutions from premier GMP-certified facilities.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  "Exclusively partnering with GMP-certified manufacturing units",
                  "Qualified team of pharmacists and quality assurance specialists",
                  "Nationwide pan-India distribution network",
                  "33+ allopathic, herbal, and ayurvedic product formulations",
                  "Full regulatory compliance with CDSCO & State Drug Authorities",
                ].map((pt, i) => (
                  <li key={i} className="flex items-start text-slate-700 text-sm">
                    <CheckCircle className="w-5 h-5 text-[#39B54A] mr-3 mt-0.5 flex-shrink-0" />
                    {pt}
                  </li>
                ))}
              </ul>
              <Link to="/about" className="inline-flex items-center text-[#2E3092] font-bold hover:text-[#1F2066] text-sm">
                Read More About Us <ArrowRight className="w-5 h-5 ml-2" />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ═══ 6. SOURCING & QUALITY PROCESS STRIP ═══ */}
      <section className="py-16 bg-gradient-to-r from-[#12133D] via-[#1E2065] to-[#0E1033] text-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-extrabold">Our Sourcing & Quality Journey</h2>
            <p className="text-slate-300 text-sm mt-2">Every batch is verified through 6 rigorous quality assurance stages</p>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {PROCESS.map((p, i) => {
              const Icon = p.icon;
              return (
                <React.Fragment key={i}>
                  <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.35, delay: i * 0.07 }}
                    className="flex flex-col items-center gap-2 px-4 py-4 rounded-2xl bg-white/10 border border-white/15 min-w-[90px] text-center"
                  >
                    <div className="w-10 h-10 rounded-xl bg-white/10 text-[#29ABE2] flex items-center justify-center">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-xs font-bold text-white">{p.step}</span>
                  </motion.div>
                  {i < PROCESS.length - 1 && (
                    <ChevronRight className="w-5 h-5 text-slate-400 hidden sm:block" />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══ 7. CERTIFICATIONS STRIP ═══ */}
      <section className="py-12 bg-white border-y border-slate-200">
        <div className="container mx-auto px-4 max-w-4xl">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-8">Manufacturing Standards & Partner Accreditations</p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {["ISO 9001:2015 Partners", "GMP-Certified Units", "WHO-GMP Guidelines", "Indian Pharmacopoeia", "CDSCO Compliant"].map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className="flex items-center gap-2.5 px-5 py-3 rounded-xl border border-slate-200 bg-slate-50 shadow-xs"
              >
                <Award className="w-5 h-5 text-[#2E3092]" />
                <span className="text-sm font-bold text-slate-800">{cert}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 8. TESTIMONIALS ═══ */}
      <section className="py-16 md:py-20 bg-slate-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-14">
            <span className="text-xs font-bold text-[#39B54A] uppercase tracking-widest bg-[#EDF8EE] px-3.5 py-1 rounded-full border border-[#39B54A]/30 mb-3 inline-block">
              Client & Partner Feedback
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">What Our Partners Say</h2>
            <p className="text-slate-600 mt-2 max-w-xl mx-auto text-sm md:text-base">
              Trusted by pharmaceutical distributors, healthcare institutions, and brands across India.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                quote: "MODI LIFESCIENCE has been our core sourcing and supply partner for liquid syrups and solid oral dosage. Their batch-to-batch consistency, rigorous analytical verification, and on-time dispatch have helped us scale seamlessly across North India.",
                name: "Dr. Rajesh V. Sharma",
                company: "Managing Director, AyurVeda HealthCorp, Jaipur",
                stars: 5
              },
              {
                quote: "Exceptional quality standards and comprehensive regulatory documentation with every single consignment. Their strict selection of GMP-certified manufacturers and transparent batch release process make them one of our most dependable vendor partners.",
                name: "Amit K. Singhania",
                company: "Head of Procurement, MediCare Pharma Distributors, Ahmedabad",
                stars: 5
              },
              {
                quote: "We partnered with MODI LIFESCIENCE for third-party procurement of our dry syrup and capsule formulations. Their reliable GMP-certified partner network and dedicated quality assurance team consistently exceed our expectations.",
                name: "Dr. Sunita Deshmukh",
                company: "Director of Formulations, BioHerb Naturals, Pune",
                stars: 5
              },
            ].map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-white rounded-2xl p-6 md:p-7 border border-slate-200 shadow-xs hover:shadow-lg hover:border-[#29ABE2]/50 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex gap-1 mb-4">
                    {Array(t.stars).fill(0).map((_, j) => (
                      <Star key={j} className="w-4 h-4 text-amber-400 fill-amber-400" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-600 italic leading-relaxed mb-6">"{t.quote}"</p>
                </div>
                <div className="pt-4 border-t border-slate-100">
                  <p className="font-bold text-slate-900 text-sm">{t.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{t.company}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══ 9. BULK SUPPLY CALLOUT ═══ */}
      <section className="py-8 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-r from-[#2E3092] via-[#24267A] to-[#1E2065] rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center gap-6 shadow-2xl text-white"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/15 text-white flex items-center justify-center flex-shrink-0">
              <Factory className="w-8 h-8 text-[#29ABE2]" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl md:text-2xl font-extrabold mb-1">Need Bulk Supply or a Sourcing Partner?</h3>
              <p className="text-slate-200 text-sm leading-relaxed">
                We specialize in contract sourcing, white-label procurement facilitation, and wholesale pharma supply across India. Our team responds within 24 hours.
              </p>
            </div>
            <Link
              to="/contact"
              className="bg-[#ED1C24] hover:bg-[#C41219] text-white px-7 py-3 rounded-xl font-bold text-sm transition-all shadow-md flex-shrink-0 whitespace-nowrap"
            >
              Contact Us Today
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ═══ 10. CTA SECTION ═══ */}
      <section className="py-20 bg-gradient-to-r from-[#1E2065] to-[#0E1033] text-white text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <img src="/images/lab.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="container mx-auto px-4 max-w-3xl relative z-10">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-6">
            Partner With Us for Wholesale & Contract Sourcing
          </h2>
          <p className="text-slate-200 mb-8 text-lg">
            Looking for a reliable distribution and sourcing partner for Allopathic, Herbal, or Ayurvedic medicines? We offer end-to-end supply backed by audited GMP-certified manufacturers.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact" className="bg-[#ED1C24] hover:bg-[#C41219] text-white px-8 py-3.5 rounded-xl font-bold shadow-lg shadow-[#ED1C24]/30 transition-all text-sm">
              Get in Touch Today
            </Link>
            <Link to="/services" className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-3.5 rounded-xl font-semibold backdrop-blur-md transition-all text-sm">
              View All Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

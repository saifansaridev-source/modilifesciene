import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Pill, FlaskConical, Stethoscope, Truck, ChevronDown, ChevronUp,
  CheckCircle2, ArrowRight, Shield, Clock, Award, Package,
  Microscope, TestTube, Leaf, Phone, HeartHandshake,
  BarChart3, Zap, MessageCircle
} from 'lucide-react';

/* ─────────────── DATA ─────────────── */
const SERVICES = [
  {
    icon: Leaf,
    title: "Ayurvedic & Herbal Formulations",
    subtitle: "Classical & Proprietary Remedies",
    color: "green",
    image: "/images/manufacturing.jpg",
    desc: "Sourcing and marketing of authentic classical and proprietary Ayurvedic and herbal medicines produced exclusively by audited, GMP-certified partner facilities. Our portfolio covers a wide range of dosage forms including Vati (tablets), Churna (powders), Asava-Arishta, Taila (medicated oils), and Avaleha.",
    bullets: [
      "Classical & proprietary Ayurvedic formulations",
      "Vati, Churna, Asava, Arishta, Taila, Avaleha",
      "100% authentic botanical extract sourcing",
      "Sourced from WHO-GMP compliant production units",
      "Full batch documentation & Certificate of Analysis",
    ],
  },
  {
    icon: FlaskConical,
    title: "Allopathic Formulations",
    subtitle: "High-Efficacy Pharmaceutical Portfolio",
    color: "skyblue",
    image: "/images/lab.jpg",
    desc: "Comprehensive portfolio of modern allopathic pharmaceutical preparations sourced from premier GMP & ISO certified manufacturers. Covering antibiotics, analgesics, multivitamins, respiratory, and gastroenterology medicines formulated under rigorous pharmacopoeial (IP/BP/USP) standards.",
    bullets: [
      "Tablets, capsules, syrups, and dry syrups",
      "Injectable & sterile parenteral formulations",
      "Strict pharmacopoeial quality compliance (IP/BP)",
      "Multi-stage microbiological & assay testing",
      "Proven bioavailability and extended shelf-life stability",
    ],
  },
  {
    icon: Stethoscope,
    title: "Contract Sourcing & Third-Party Facilitation",
    subtitle: "B2B Manufacturing Partner Alliances",
    color: "navy",
    image: "/images/products.jpg",
    desc: "End-to-end third-party manufacturing facilitation for pharma brands, startups, and healthcare distributors. We connect you with vetted, GMP-certified manufacturing partners and manage formulation specifications, packaging coordination, and regulatory compliance from start to finish.",
    bullets: [
      "Access to audited GMP-certified partner network",
      "White-label & private-label brand coordination",
      "Regulatory documentation & dossier support",
      "Flexible batch sizes (pilot batches to commercial volumes)",
      "Punctual dispatch with complete batch traceability",
    ],
  },
  {
    icon: Truck,
    title: "Bulk Supply & Pan-India Distribution",
    subtitle: "Wholesale Pharmaceutical Network",
    color: "red",
    image: "/images/hero.jpg",
    desc: "Nationwide wholesale supply of standardized herbal extracts, raw material intermediates, and finished pharmaceutical products to hospitals, pharmacy chains, distributors, and institutional buyers across India. We maintain reliable supply chains with real-time tracking.",
    bullets: [
      "Pan-India logistics & dedicated distribution network",
      "Institutional supply (hospitals, nursing homes, clinics)",
      "Standardized herbal extract & pharmaceutical supply",
      "Temperature-controlled handling where required",
      "Dedicated key-account and post-dispatch support",
    ],
  },
];

const CAPABILITIES = [
  { label: "Tablets & Coated Tablets", icon: Pill },
  { label: "Soft & Hard Gelatin Capsules", icon: Package },
  { label: "Syrups & Oral Suspensions", icon: FlaskConical },
  { label: "Injectable Formulations", icon: TestTube },
  { label: "Dry Syrups (Pediatric)", icon: Microscope },
  { label: "Gels, Ointments & Creams", icon: Leaf },
  { label: "Nano Shots & Oral Solutions", icon: Zap },
  { label: "Drops (Ear, Eye, Nasal)", icon: Shield },
];

const PROCESS_STEPS = [
  { num: "01", title: "Inquiry & NDA", desc: "Submit your requirement. We sign an NDA and conduct initial feasibility review." },
  { num: "02", title: "Partner Selection & Planning", desc: "We match your specifications with our vetted GMP-certified manufacturing partner network and prepare a project plan." },
  { num: "03", title: "Sample Development", desc: "Sample batch is produced at partner facility and tested for potency, stability, and regulatory markers." },
  { num: "04", title: "Client Approval", desc: "Samples and analytical reports submitted for your review, with modifications incorporated prior to sign-off." },
  { num: "05", title: "Commercial Batch Production", desc: "Approved formulation is scaled to commercial batch under strict GMP guidelines and real-time QC oversight." },
  { num: "06", title: "Quality Testing & Batch Release", desc: "Finished goods undergo comprehensive QC: assay, dissolution, microbiology, and packaging integrity verification." },
  { num: "07", title: "Dispatch & Regulatory Support", desc: "Consignment dispatched across India with complete batch records, Certificate of Analysis (CoA), and dossier documentation." },
];

const WHY_US = [
  { icon: Award, title: "GMP-Certified Partner Network", desc: "Strategic alliances exclusively with WHO-GMP and ISO 9001:2015 certified manufacturing facilities.", bg: "bg-[#EEF0FB]", color: "text-[#2E3092]" },
  { icon: Zap, title: "Flexible Batch Sizing", desc: "From pilot batches (10,000 units) to large commercial volumes — scalable to match your brand's growth.", bg: "bg-[#E8F6FC]", color: "text-[#29ABE2]" },
  { icon: Shield, title: "Regulatory Support", desc: "Assistance with drug licensing dossiers, Form 44 submissions, and regulatory compliance records.", bg: "bg-[#EDF8EE]", color: "text-[#39B54A]" },
  { icon: HeartHandshake, title: "White-Label Facilitation", desc: "Procure finished formulations under your brand name with comprehensive packaging and labelling coordination.", bg: "bg-[#FDF0F1]", color: "text-[#ED1C24]" },
  { icon: Clock, title: "On-Time Supply", desc: "Committed supply schedules and dedicated account management at every stage of the procurement cycle.", bg: "bg-[#EEF0FB]", color: "text-[#2E3092]" },
  { icon: BarChart3, title: "Competitive Pricing", desc: "Transparent B2B cost structures, volume benefits, and long-term supply agreements for committed buyers.", bg: "bg-[#EDF8EE]", color: "text-[#39B54A]" },
];

const FAQS = [
  { q: "What is the minimum order quantity (MOQ) for third-party contract sourcing?", a: "MOQ typically starts at 10,000 units for solid dosage forms (tablets/capsules) and 5,000 bottles for liquid syrups. We can also coordinate pilot batches for new product rollouts." },
  { q: "What certifications do your partner manufacturing facilities hold?", a: "All our manufacturing partner facilities hold WHO-GMP certification and ISO 9001:2015 accreditation. Formulations are manufactured in strict compliance with Indian Pharmacopoeia (IP) and CDSCO standards." },
  { q: "Can you assist with custom formulation coordination?", a: "Yes — through our technical team and partner R&D laboratories, we facilitate custom formulation development including sustained-release, pediatric suspensions, and novel herbal blends." },
  { q: "Do you provide regulatory support and batch documentation?", a: "Yes. Every consignment is accompanied by a Certificate of Analysis (CoA), batch release records, and regulatory dossier assistance for state drug authority submissions." },
  { q: "What is the typical timeline for third-party contract supply?", a: "Standard timelines are: Formulation and feasibility (2-4 weeks), Sample review (2-3 weeks), and Bulk production & dispatch (2-4 weeks depending on batch size)." },
  { q: "Do you offer private-label / white-label packaging coordination?", a: "Yes. We coordinate with accredited packaging and printing vendors for carton designs, foil printing, and labels, delivering market-ready units under your brand." },
];

const colorMap: Record<string, { badge: string; iconBox: string; iconColor: string; btn: string }> = {
  green: {
    badge: "bg-[#EDF8EE] text-[#39B54A] border-[#39B54A]/30",
    iconBox: "bg-[#EDF8EE] border-[#39B54A]/20",
    iconColor: "text-[#39B54A]",
    btn: "bg-[#39B54A] hover:bg-[#2B8C39] shadow-[#39B54A]/25",
  },
  skyblue: {
    badge: "bg-[#E8F6FC] text-[#29ABE2] border-[#29ABE2]/30",
    iconBox: "bg-[#E8F6FC] border-[#29ABE2]/20",
    iconColor: "text-[#29ABE2]",
    btn: "bg-[#29ABE2] hover:bg-[#1988B8] shadow-[#29ABE2]/25",
  },
  navy: {
    badge: "bg-[#EEF0FB] text-[#2E3092] border-[#2E3092]/30",
    iconBox: "bg-[#EEF0FB] border-[#2E3092]/20",
    iconColor: "text-[#2E3092]",
    btn: "bg-[#2E3092] hover:bg-[#1F2066] shadow-[#2E3092]/25",
  },
  red: {
    badge: "bg-[#FDF0F1] text-[#ED1C24] border-[#ED1C24]/30",
    iconBox: "bg-[#FDF0F1] border-[#ED1C24]/20",
    iconColor: "text-[#ED1C24]",
    btn: "bg-[#ED1C24] hover:bg-[#C41219] shadow-[#ED1C24]/25",
  },
};

export default function Services() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <div className="bg-slate-50 overflow-x-hidden">
      {/* 1. HERO */}
      <section className="relative min-h-[100svh] md:min-h-[88vh] flex items-center overflow-hidden bg-[#12133D]">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.75, ease: 'easeOut' }}
          className="absolute inset-0 z-0 pointer-events-none"
        >
          <img
            src="/images/manufacturing.jpg"
            alt="Manufacturing Facility"
            className="w-full h-full object-cover object-center"
          />
          <div 
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(135deg, rgba(30,32,101,0.95) 0%, rgba(46,48,146,0.88) 50%, rgba(41,171,226,0.45) 100%)'
            }}
          />
        </motion.div>

        <div className="absolute -top-24 right-0 w-[500px] h-[500px] bg-[#29ABE2]/10 rounded-full blur-3xl pointer-events-none z-0" />

        <div className="container mx-auto px-4 md:px-8 z-10 relative max-w-7xl py-20 md:py-24">
          <div className="grid lg:grid-cols-2 gap-10 items-center">

            {/* LEFT: Text content */}
            <div className="text-white space-y-5 md:space-y-7 pt-8 pb-6 lg:py-0">
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
              >
                <span className="inline-flex items-center gap-1.5 py-1.5 px-4 rounded-full bg-[#39B54A]/20 border border-[#39B54A]/40 text-[#52C762] text-xs font-semibold uppercase tracking-wider backdrop-blur-md">
                  <Shield className="w-3.5 h-3.5 text-[#39B54A]" /> GMP & ISO Compliant Partner Facilities
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.2 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-[1.08] tracking-tight"
              >
                Pharmaceutical{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#29ABE2] to-[#39B54A]">
                  Sourcing & Supply
                </span>{' '}
                Services
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.32 }}
                className="text-base md:text-lg text-slate-200 leading-relaxed max-w-xl"
              >
                From Ayurvedic and herbal remedies to allopathic contract sourcing — MODI LIFESCIENCE delivers end-to-end pharmaceutical solutions with verified quality at every stage.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.42 }}
                className="flex flex-col sm:flex-row gap-4"
              >
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-[#ED1C24] hover:bg-[#C41219] text-white px-8 py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-[#ED1C24]/30 text-sm"
                >
                  Request a Quote <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href="#services-detail"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white px-8 py-3.5 rounded-xl font-semibold transition-all backdrop-blur-sm text-sm"
                >
                  Explore Services ↓
                </a>
              </motion.div>

              {/* Trust badges */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.54 }}
                className="flex flex-wrap gap-3 pt-2"
              >
                {['GMP Partner Network', 'WHO-GMP Compliant', 'CDSCO Regulated', 'IP Standards'].map((b, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#29ABE2] flex-shrink-0" />
                    <span className="text-xs font-semibold text-white/90">{b}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* RIGHT: manufacturing.jpg with floating cert card */}
            <div className="relative hidden lg:flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
                className="relative w-full max-w-lg"
              >
                <div className="rounded-3xl overflow-hidden shadow-2xl border-2 border-white/10 aspect-[4/5]">
                  <img
                    src="/images/manufacturing.jpg"
                    alt="GMP Partner Manufacturing Facility"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12133D]/60 via-transparent to-transparent" />
                </div>

                {/* Floating badge */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md px-5 py-3 rounded-2xl border border-white shadow-xl text-slate-900"
                >
                  <div className="text-lg font-black text-[#2E3092]">GMP & ISO</div>
                  <div className="text-xs text-slate-600 font-semibold">Partner Standards</div>
                </motion.div>
              </motion.div>

              {/* Floating stat cards */}
              <div className="absolute -right-4 top-1/2 -translate-y-1/2 flex flex-col gap-4">
                {[
                  { label: 'GMP-Certified Sourcing', sub: 'Partner Manufacturing Standards', icon: Award },
                  { label: '8 Dosage Forms Handled', sub: 'Tablets to Injectables', icon: Package },
                  { label: 'End-to-End Support', sub: 'Sourcing to Dispatch', icon: HeartHandshake },
                ].map((card, i) => {
                  const CardIcon = card.icon;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.5 + i * 0.15 }}
                    >
                      <motion.div
                        animate={{ y: [0, i % 2 === 0 ? -4 : 4, 0] }}
                        transition={{ duration: 3.6 + i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
                        className="bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3 shadow-xl border border-slate-100 flex items-center gap-3 min-w-[205px]"
                      >
                        <div className="w-9 h-9 rounded-xl bg-[#2E3092] text-white flex items-center justify-center flex-shrink-0">
                          <CardIcon className="w-4.5 h-4.5 text-[#29ABE2]" />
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

      {/* 2. SERVICE OVERVIEW CARDS */}
      <section id="services-detail" className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Our Core Services
            </h2>
            <p className="text-slate-600 mt-3 max-w-2xl mx-auto">
              Four pillars of excellence driving MODI LIFESCIENCE's pharmaceutical sourcing and distribution operations.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {SERVICES.map((srv, i) => {
              const Icon = srv.icon;
              const theme = colorMap[srv.color];
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: i * 0.1 }}
                  className="bg-white rounded-3xl p-8 border border-slate-200 hover:shadow-xl transition-all hover:-translate-y-1 flex gap-6"
                >
                  <div className={`flex-shrink-0 w-16 h-16 rounded-2xl ${theme.iconBox} border flex items-center justify-center`}>
                    <Icon className={`w-8 h-8 ${theme.iconColor}`} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{srv.title}</h3>
                    <p className="text-xs font-semibold text-slate-500 mb-2">{srv.subtitle}</p>
                    <p className="text-slate-600 text-sm leading-relaxed">{srv.desc.slice(0, 180)}...</p>
                    <a href={`#service-${i}`} className="inline-flex items-center gap-1.5 text-[#2E3092] text-xs font-bold mt-3 hover:text-[#29ABE2]">
                      Read More <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. DETAILED SERVICE SECTIONS */}
      {SERVICES.map((srv, i) => {
        const Icon = srv.icon;
        const theme = colorMap[srv.color];
        const isEven = i % 2 === 0;
        return (
          <section key={i} id={`service-${i}`} className={`py-20 ${isEven ? 'bg-white' : 'bg-slate-50'}`}>
            <div className="container mx-auto px-4 max-w-6xl">
              <div className={`flex flex-col lg:flex-row ${isEven ? '' : 'lg:flex-row-reverse'} gap-12 items-center`}>
                {/* Image */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55 }}
                  className="lg:w-1/2 relative overflow-hidden rounded-3xl shadow-xl w-full"
                >
                  <img
                    src={srv.image}
                    alt={srv.title}
                    className="w-full h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                  <div className={`absolute bottom-6 left-6 px-4 py-2 rounded-xl bg-white/90 backdrop-blur-md flex items-center gap-2 text-sm font-bold text-slate-900`}>
                    <Icon className={`w-5 h-5 ${theme.iconColor}`} />
                    {srv.title}
                  </div>
                </motion.div>

                {/* Content */}
                <motion.div
                  initial={{ opacity: 0, x: isEven ? 30 : -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55 }}
                  className="lg:w-1/2 space-y-5"
                >
                  <span className={`text-xs font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full border inline-block ${theme.badge}`}>
                    {srv.subtitle}
                  </span>
                  <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">{srv.title}</h2>
                  <p className="text-slate-600 leading-relaxed">{srv.desc}</p>
                  <ul className="space-y-2.5">
                    {srv.bullets.map((b, j) => (
                      <li key={j} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="w-4 h-4 text-[#39B54A] flex-shrink-0 mt-0.5" />
                        {b}
                      </li>
                    ))}
                  </ul>
                  <Link to="/contact" className={`inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white transition-all shadow-md ${theme.btn}`}>
                    Inquire About This Service <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              </div>
            </div>
          </section>
        );
      })}

      {/* 4. MANUFACTURING CAPABILITIES */}
      <section className="py-20 bg-gradient-to-b from-[#12133D] to-[#1E2065] text-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-14">
            <span className="text-xs font-bold text-[#39B54A] uppercase tracking-widest bg-[#39B54A]/10 px-3.5 py-1 rounded-full border border-[#39B54A]/20 mb-3 inline-block">
              Dosage Forms Handled
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight">Our Sourcing Capabilities</h2>
            <p className="text-slate-300 mt-3 max-w-xl mx-auto">
              Versatile partner network capable of delivering 8 major pharmaceutical dosage forms produced under strict GMP standards.
            </p>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {CAPABILITIES.map((cap, i) => {
              const Icon = cap.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.35, delay: i * 0.05 }}
                  className="bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/15 rounded-2xl p-5 text-center transition-all hover:-translate-y-1 group"
                >
                  <div className="w-12 h-12 rounded-xl bg-white/10 group-hover:bg-[#29ABE2]/20 text-[#29ABE2] flex items-center justify-center mx-auto mb-3 transition-colors">
                    <Icon className="w-6 h-6" />
                  </div>
                  <p className="text-sm font-semibold text-white leading-tight">{cap.label}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. CONTRACT SOURCING & SUPPLY PROCESS */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-14">
            <span className="text-xs font-bold text-[#2E3092] uppercase tracking-widest bg-[#EEF0FB] px-3.5 py-1 rounded-full border border-[#2E3092]/20 mb-3 inline-block">
              Step-by-Step Workflow
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Our Sourcing & Supply Process</h2>
            <p className="text-slate-600 mt-3 max-w-xl mx-auto">
              A transparent, quality-first process from your initial inquiry to verified dispatch.
            </p>
          </div>
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#2E3092] via-[#29ABE2] to-[#39B54A] hidden sm:block" />
            <div className="space-y-6">
              {PROCESS_STEPS.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="flex gap-6 pl-0 sm:pl-20 relative"
                >
                  <div className="absolute left-0 top-3 w-16 h-16 rounded-full bg-gradient-to-tr from-[#2E3092] to-[#29ABE2] text-white flex items-center justify-center font-extrabold text-sm shadow-lg hidden sm:flex">
                    {step.num}
                  </div>
                  <div className="bg-slate-50 rounded-2xl p-6 flex-1 border border-slate-200 hover:border-[#29ABE2] hover:shadow-md transition-all">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="sm:hidden text-xs font-extrabold text-[#2E3092] bg-[#EEF0FB] px-2 py-0.5 rounded">{step.num}</span>
                      <h3 className="font-bold text-slate-900">{step.title}</h3>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{step.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-14">
            <span className="text-xs font-bold text-[#39B54A] uppercase tracking-widest bg-[#EDF8EE] px-3.5 py-1 rounded-full border border-[#39B54A]/30 mb-3 inline-block">
              B2B Sourcing Partner
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
              Why Choose MODI LIFESCIENCE?
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {WHY_US.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: i * 0.08 }}
                  className="bg-white rounded-2xl p-6 border border-slate-200 hover:border-[#29ABE2] hover:shadow-lg transition-all group"
                >
                  <div className={`w-12 h-12 rounded-xl ${item.bg} group-hover:bg-[#2E3092] ${item.color} group-hover:text-white flex items-center justify-center mb-4 transition-all`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-slate-900 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* B2B PARTNERSHIP CALLOUT */}
      <section className="py-8 bg-slate-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-r from-[#2E3092] via-[#24267A] to-[#1E2065] rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center gap-6 shadow-2xl text-white"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/15 text-white flex items-center justify-center flex-shrink-0">
              <HeartHandshake className="w-8 h-8 text-[#29ABE2]" />
            </div>
            <div className="flex-1 text-center md:text-left">
              <h3 className="text-xl md:text-2xl font-extrabold mb-1">Need Bulk Supply or a Sourcing Partner?</h3>
              <p className="text-slate-200 text-sm leading-relaxed">
                We specialize in contract sourcing, white-label procurement, and wholesale pharma supply across India. Our team responds within 24 hours.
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

      {/* 7. FAQ ACCORDION */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-[#2E3092] uppercase tracking-widest bg-[#EEF0FB] px-3.5 py-1 rounded-full border border-[#2E3092]/20 mb-3 inline-block">
              Have Questions?
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="space-y-3">
            {FAQS.map((faq, i) => (
              <div key={i} className="border border-slate-200 rounded-2xl overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between px-6 py-4 text-left bg-white hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  <span className="font-semibold text-slate-900 text-sm pr-4">{faq.q}</span>
                  {openFaq === i
                    ? <ChevronUp className="w-5 h-5 text-[#2E3092] flex-shrink-0" />
                    : <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />
                  }
                </button>
                <AnimatePresence>
                  {openFaq === i && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.28, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <p className="px-6 py-4 text-slate-600 text-sm leading-relaxed bg-slate-50 border-t border-slate-100">
                        {faq.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. CERTIFICATIONS STRIP */}
      <section className="py-12 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 max-w-4xl">
          <p className="text-center text-xs font-bold uppercase tracking-widest text-slate-400 mb-8">Partner Standards & Accreditations</p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            {["ISO 9001:2015 Partners", "GMP-Certified Units", "WHO-GMP Guidelines", "Indian Pharmacopoeia (IP)", "CDSCO Compliant"].map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.06 }}
                className="flex items-center gap-2.5 px-5 py-3 rounded-xl bg-white border border-slate-200 shadow-xs"
              >
                <Shield className="w-5 h-5 text-[#2E3092]" />
                <span className="text-sm font-bold text-slate-800">{cert}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. CTA */}
      <section className="py-20 bg-gradient-to-r from-[#1E2065] to-[#0E1033] text-white">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            Ready to Partner with MODI LIFESCIENCE?
          </h2>
          <p className="text-slate-200 mb-8">
            Send us your product specifications, volume requirements, or partnership inquiry. Our team responds within 24 hours.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact" className="w-full sm:w-auto px-8 py-3.5 bg-[#ED1C24] hover:bg-[#C41219] text-white font-bold rounded-xl shadow-lg shadow-[#ED1C24]/30 transition-all text-sm">
              Send an Inquiry
            </Link>
            <a href="tel:+916376019655" className="w-full sm:w-auto px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 backdrop-blur-md transition-all text-sm flex items-center justify-center gap-2">
              <Phone className="w-4 h-4" /> +91 63760 19655
            </a>
            <a 
              href="https://wa.me/916376019655?text=Hello%20MODI%20LIFESCIENCE,%20I%20want%20to%20inquire%20about%20third-party%20sourcing%20and%20supply%20services."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 bg-[#39B54A] hover:bg-[#2B8C39] text-white font-semibold rounded-xl transition-all text-sm flex items-center justify-center gap-2 shadow-md"
            >
              <MessageCircle className="w-4 h-4" /> WhatsApp Us
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}

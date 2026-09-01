import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Award, ShieldCheck, HeartPulse, Sparkles, User, Linkedin, Mail,
  CheckCircle2, Factory, Microscope, Layers, Compass, Leaf, Target,
  Eye, Building2, FlaskConical, Scale, Zap, ArrowRight, Phone
} from 'lucide-react';

const LEADERSHIP_PHOTO = "/images/leadership.jpg";
const LEADERSHIP_TEAM = [
  {
    name: "Mr. Rishi Mittal",
    designation: "Managing Director & Founder",
    bio: "A pharmaceutical industry veteran with decades of experience in Ayurvedic, herbal, and allopathic medicine sourcing and distribution, Mr. Rishi Mittal founded MODI LIFESCIENCE with an unwavering commitment to authentic, high-standard, and accessible healthcare solutions across India.",
    credentials: "Senior Healthcare Executive | Quality Sourcing & Compliance",
  },
  {
    name: "Mr. Anuj Mittal",
    designation: "Director — Business Development",
    bio: "Driving MODI LIFESCIENCE's national expansion strategy, Mr. Anuj Mittal leads third-party manufacturing alliances, B2B distribution networks, and strategic growth for the next generation of the company.",
    credentials: "Business Strategy | Pharma Distribution & Partner Alliances",
  },
];

const TIMELINE_MILESTONES = [
  {
    year: "2026",
    title: "Company Incorporation & Foundation",
    desc: "MODI LIFESCIENCE PRIVATE LIMITED officially incorporated in Rajasthan (CIN: U21003RJ2026PTC112321) with a mission to bridge classical Ayurveda, herbal remedies, and modern allopathic medicine.",
    tag: "Milestone"
  },
  {
    year: "2026",
    title: "Partner Facility Audits & GMP Network",
    desc: "Established strategic alliances with audited, state-of-the-art GMP-certified manufacturing plants equipped with modern cleanrooms, automated dosage lines, and advanced analytical testing labs.",
    tag: "Infrastructure"
  },
  {
    year: "2026",
    title: "Quality Certifications & Compliance",
    desc: "Implemented rigorous quality verification procedures and multi-stage batch safety testing protocols across all product categories.",
    tag: "Compliance"
  },
  {
    year: "2026+",
    title: "Catalogue Expansion to 33+ Formulations",
    desc: "Rollout of comprehensive therapeutic portfolio across Tablets, Syrups, Injections, Capsules, Dry Syrups, Gels, and Nano Shots.",
    tag: "Growth"
  }
];

// Rotating strictly across brand palette
const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: "Uncompromising Integrity",
    desc: "Ethical pharmaceutical practices, honest labeling, and strict compliance with national & international standards.",
    bg: "bg-[#EEF0FB]",
    color: "text-[#2E3092]"
  },
  {
    icon: Sparkles,
    title: "Clinical Purity",
    desc: "Every herbal extract and chemical intermediate is 100% tested for identity, potency, and heavy metal absence.",
    bg: "bg-[#E8F6FC]",
    color: "text-[#29ABE2]"
  },
  {
    icon: Microscope,
    title: "Modern Innovation",
    desc: "Combining centuries-old botanical wisdom with contemporary nano-emulsion and sustained-release delivery systems.",
    bg: "bg-[#EDF8EE]",
    color: "text-[#39B54A]"
  },
  {
    icon: Target,
    title: "Patient-Centric Efficacy",
    desc: "Formulations engineered for superior bioavailability, therapeutic speed, and zero compromise on safety.",
    bg: "bg-[#FDF0F1]",
    color: "text-[#ED1C24]"
  },
  {
    icon: Leaf,
    title: "Sustainable Sourcing",
    desc: "Eco-friendly botanical procurement supporting sustainable farming communities and biodiversity conservation.",
    bg: "bg-[#EDF8EE]",
    color: "text-[#39B54A]"
  },
  {
    icon: Scale,
    title: "Affordable Healthcare",
    desc: "Providing premium quality pharmaceutical and Ayurvedic treatments accessible to millions across India.",
    bg: "bg-[#EEF0FB]",
    color: "text-[#2E3092]"
  }
];

const DEPARTMENTS = [
  {
    title: "Sourcing & Partner Alliances",
    desc: "Evaluating and auditing GMP-certified partner facilities, raw material verification, and extract standardization.",
    icon: Microscope,
    bg: "bg-[#EEF0FB]",
    color: "text-[#2E3092]"
  },
  {
    title: "Operations & Supply Coordination",
    desc: "Managing commercial batch schedules across solid, liquid, and sterile parenteral partner production lines.",
    icon: Factory,
    bg: "bg-[#EDF8EE]",
    color: "text-[#39B54A]"
  },
  {
    title: "Quality Assurance & Batch QC",
    desc: "Certificate of Analysis verification, independent batch assays, and release protocol checks.",
    icon: ShieldCheck,
    bg: "bg-[#E8F6FC]",
    color: "text-[#29ABE2]"
  },
  {
    title: "Regulatory Affairs",
    desc: "Drug licensing, pharmacopoeial documentation, batch records, and regulatory dossiers.",
    icon: Scale,
    bg: "bg-[#FDF0F1]",
    color: "text-[#ED1C24]"
  },
  {
    title: "Supply Chain & Distribution",
    desc: "Temperature-controlled warehousing, pan-India logistics, and dedicated dispatch networks.",
    icon: Layers,
    bg: "bg-[#EEF0FB]",
    color: "text-[#2E3092]"
  }
];

const INFRASTRUCTURE_HIGHLIGHTS = [
  {
    title: "Automated Tableting & Coating",
    desc: "High-speed rotary tablet presses with precision weight control and aqueous film coating at GMP partner units."
  },
  {
    title: "Liquid Oral Filling & Capping",
    desc: "Sterile automated liquid bottling lines for syrups and oral suspensions with online labelling at partner facilities."
  },
  {
    title: "Analytical Testing Laboratories",
    desc: "Equipped with advanced HPLC, spectrophotometers, stability chambers, and microbiology test suites."
  },
  {
    title: "Parenteral & Injectable Standards",
    desc: "Aseptic sterile filling units for ampoules and vials adhering to strict particulate and sterility standards."
  }
];

export default function About() {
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
            src="/images/team.jpg"
            alt="MODI LIFESCIENCE Team & Facility"
            className="w-full h-full object-cover object-center"
          />
          <div 
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(135deg, rgba(30,32,101,0.95) 0%, rgba(46,48,146,0.88) 50%, rgba(41,171,226,0.45) 100%)'
            }}
          />
        </motion.div>

        <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#29ABE2]/10 rounded-full blur-3xl pointer-events-none z-0" />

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
                  <Building2 className="w-3.5 h-3.5 text-[#39B54A]" /> CIN: U21003RJ2026PTC112321 · Rajasthan, India
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 28 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65, delay: 0.2 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black leading-[1.08] tracking-tight"
              >
                Driven by Purpose,{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#29ABE2] to-[#39B54A]">
                  Guided by Purity
                </span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.32 }}
                className="text-base md:text-lg text-slate-200 leading-relaxed max-w-xl"
              >
                A trusted pharmaceutical, herbal, and Ayurvedic sourcing and distribution enterprise dedicated to therapeutic purity, clinical excellence, and accessible natural healthcare across India.
              </motion.p>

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
                  View Our Products <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 border border-white/30 text-white px-8 py-3.5 rounded-xl font-semibold transition-all backdrop-blur-sm text-sm"
                >
                  Get in Touch
                </Link>
              </motion.div>
            </div>

            {/* RIGHT: team.jpg with floating credential cards */}
            <div className="relative hidden lg:flex items-center justify-center">
              <motion.div
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
                className="relative w-full max-w-lg"
              >
                <div className="rounded-3xl overflow-hidden shadow-2xl border-2 border-white/10 aspect-[4/5]">
                  <img
                    src="/images/team.jpg"
                    alt="MODI LIFESCIENCE Leadership & Team"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#12133D]/60 via-transparent to-transparent" />
                </div>

                {/* Floating: 2026 Founded badge */}
                <motion.div
                  animate={{ y: [0, -5, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-md px-5 py-3 rounded-2xl border border-white shadow-xl text-slate-900"
                >
                  <div className="text-xl font-black text-[#2E3092]">2026</div>
                  <div className="text-xs text-slate-600 font-semibold">Established in Rajasthan</div>
                </motion.div>
              </motion.div>

              {/* Floating credential cards on right edge */}
              <div className="absolute -right-4 top-1/2 -translate-y-1/2 flex flex-col gap-4">
                {[
                  { label: 'GMP-Certified Sourcing', sub: 'Audited Partner Units', icon: Award },
                  { label: '100% Quality Assured', sub: 'Batch Verification', icon: ShieldCheck },
                ].map((card, i) => {
                  const CardIcon = card.icon;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.55 + i * 0.18 }}
                    >
                      <motion.div
                        animate={{ y: [0, i % 2 === 0 ? -4 : 4, 0] }}
                        transition={{ duration: 3.8 + i * 0.5, repeat: Infinity, ease: 'easeInOut' }}
                        className="bg-white/95 backdrop-blur-md rounded-2xl px-4 py-3 shadow-xl border border-slate-100 flex items-center gap-3 min-w-[210px]"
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

      {/* 2. OUR STORY SECTION */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="flex flex-col lg:flex-row gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="lg:w-1/2 space-y-5"
            >
              <span className="text-xs font-bold text-[#39B54A] uppercase tracking-widest bg-[#EDF8EE] px-3.5 py-1 rounded-full border border-[#39B54A]/30 inline-block">
                Our Heritage & Vision
              </span>
              <h2 className="text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight">
                Ancient Heritage Meets Modern Science
              </h2>
              <p className="text-slate-600 leading-relaxed text-base">
                MODI LIFESCIENCE PRIVATE LIMITED was established with a singular vision: to bridge the gap between ancient Ayurvedic wisdom and modern healthcare needs. Based in Rajasthan, India, we specialize as a trusted sourcing and marketing partner for high-quality Allopathic, Herbal, and Ayurvedic pharmaceutical preparations, partnering exclusively with GMP-certified manufacturing units.
              </p>
              <p className="text-slate-600 leading-relaxed text-base">
                Over the years, we have built a stellar reputation for uncompromising quality, authentic formulations, and rigorous batch verification standards. Our manufacturing partners operate under strict WHO-GMP and ISO guidelines while maintaining the sanctity of classical and modern formulation methods.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="text-2xl font-black text-[#2E3092]">GMP & ISO</div>
                  <div className="text-xs text-slate-500 font-medium mt-0.5">Partner Standards</div>
                </div>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200">
                  <div className="text-2xl font-black text-[#39B54A]">100% Tested</div>
                  <div className="text-xs text-slate-500 font-medium mt-0.5">Batch Quality Assurance</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="lg:w-1/2 relative"
            >
              <div className="rounded-3xl overflow-hidden shadow-2xl border-4 border-slate-100">
                <img src="/images/manufacturing.jpg" alt="GMP Partner Facility" className="w-full object-cover h-[420px]" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. COMPANY TIMELINE & MILESTONES */}
      <section className="py-20 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-14">
            <span className="text-xs font-bold text-[#2E3092] uppercase tracking-widest bg-[#EEF0FB] px-3.5 py-1 rounded-full border border-[#2E3092]/20 mb-3 inline-block">
              Corporate Journey
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
              Key Milestones & Growth
            </h2>
            <p className="text-slate-600 mt-2 max-w-xl mx-auto">
              Our continuous trajectory of pharmaceutical excellence, facility scaling, and compliance achievements.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#2E3092] via-[#29ABE2] to-[#39B54A] hidden sm:block" />
            <div className="space-y-6">
              {TIMELINE_MILESTONES.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: i * 0.1 }}
                  className="flex gap-6 pl-0 sm:pl-20 relative"
                >
                  <div className="absolute left-0 top-3 w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#2E3092] to-[#29ABE2] text-white flex flex-col items-center justify-center font-bold shadow-lg hidden sm:flex">
                    <span className="text-xs text-sky-200 uppercase font-semibold">{item.tag}</span>
                    <span className="text-sm font-extrabold">{item.year}</span>
                  </div>
                  <div className="bg-white rounded-2xl p-6 flex-1 border border-slate-200 shadow-xs hover:border-[#29ABE2] transition-all">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-extrabold text-slate-900 text-base">{item.title}</h3>
                      <span className="text-xs font-bold text-[#39B54A] bg-[#EDF8EE] px-2.5 py-1 rounded-full border border-[#39B54A]/30">
                        {item.year}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. COMPANY LEADERSHIP */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <span className="text-xs font-bold text-[#2E3092] uppercase tracking-widest bg-[#EEF0FB] px-3.5 py-1 rounded-full border border-[#2E3092]/20 mb-3 inline-block">
              Executive Governance
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 tracking-tight">
              Company Leadership
            </h2>
            <p className="text-slate-600 text-sm md:text-base mt-2">
              Driven by dedicated healthcare professionals committed to ethical sourcing, clinical purity, and accessible healthcare solutions across India.
            </p>
          </div>

          <div className="bg-gradient-to-br from-[#0E1033] via-[#1E2065] to-[#0E1033] rounded-3xl overflow-hidden text-white shadow-2xl relative border border-[#2E3092]/30">
            <div className="absolute top-0 right-0 w-80 h-80 bg-[#29ABE2]/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#39B54A]/10 rounded-full blur-3xl pointer-events-none" />

            <div className="flex flex-col lg:flex-row relative z-10">
              {/* Leadership Portrait Photo */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="lg:w-2/5 xl:w-1/3 flex-shrink-0 relative"
              >
                <div className="relative h-80 sm:h-96 lg:h-full min-h-[420px] overflow-hidden">
                  <img
                    src={LEADERSHIP_PHOTO}
                    alt="MODI LIFESCIENCE Leadership"
                    className="w-full h-full object-cover object-top"
                    onError={(e: any) => { e.target.src = '/images/team.jpg'; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0E1033]/60 via-transparent to-transparent lg:bg-gradient-to-r lg:from-transparent lg:to-[#0E1033]/40" />
                </div>
              </motion.div>

              {/* Leader Details */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7 }}
                className="flex-1 p-8 md:p-10 lg:p-12 space-y-8 flex flex-col justify-center"
              >
                {LEADERSHIP_TEAM.map((leader, i) => (
                  <div key={i} className={i > 0 ? "pt-8 border-t border-white/10" : ""}>
                    <span className="text-xs font-bold uppercase tracking-widest text-[#39B54A] bg-[#39B54A]/10 px-3 py-1 rounded-full border border-[#39B54A]/20 inline-block mb-2">
                      {leader.designation}
                    </span>
                    <h3 className="text-xl md:text-2xl font-extrabold text-white tracking-tight">
                      {leader.name}
                    </h3>
                    <p className="text-xs text-[#29ABE2] font-medium mt-1 mb-3">
                      {leader.credentials}
                    </p>
                    <p className="text-slate-300 text-sm md:text-base leading-relaxed">
                      {leader.bio}
                    </p>
                  </div>
                ))}

                <div className="pt-4 flex flex-wrap items-center gap-4 text-xs">
                  <span className="flex items-center gap-1.5 text-slate-300 font-medium">
                    <ShieldCheck className="w-4 h-4 text-[#39B54A]" /> GMP-Certified Manufacturing Partners
                  </span>
                  <span className="flex items-center gap-1.5 text-slate-300 font-medium">
                    <ShieldCheck className="w-4 h-4 text-[#39B54A]" /> Pan-India B2B Distribution
                  </span>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CORE VALUES SECTION */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-14">
            <span className="text-xs font-bold text-[#39B54A] uppercase tracking-widest bg-[#EDF8EE] px-3.5 py-1 rounded-full border border-[#39B54A]/30 mb-3 inline-block">
              Guiding Principles
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
              Our Core Values
            </h2>
            <p className="text-slate-600 mt-2 max-w-xl mx-auto">
              Six institutional values that define every formula, batch, and partnership at MODI LIFESCIENCE.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CORE_VALUES.map((val, i) => {
              const Icon = val.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: i * 0.07 }}
                  className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs hover:border-[#29ABE2] hover:shadow-lg transition-all"
                >
                  <div className={`w-12 h-12 rounded-xl ${val.bg} ${val.color} flex items-center justify-center mb-4`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-extrabold text-slate-900 text-base mb-2">{val.title}</h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{val.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. MISSION & VISION */}
      <section className="py-20 bg-white border-y border-slate-200">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="bg-gradient-to-br from-[#2E3092] to-[#1E2065] text-white p-8 rounded-3xl shadow-xl space-y-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/10 text-[#29ABE2] flex items-center justify-center">
                <Target className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold">Our Mission</h3>
              <p className="text-slate-200 text-sm leading-relaxed">
                To provide safe, effective, and affordable healthcare solutions globally, while promoting the authentic healing sciences of Ayurveda, herbal supplements, and allopathic medicines through rigorous sourcing, quality verification, and strict clinical standards.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-gradient-to-br from-[#1E2065] to-[#0E1033] text-white p-8 rounded-3xl shadow-xl space-y-4"
            >
              <div className="w-12 h-12 rounded-2xl bg-white/10 text-[#39B54A] flex items-center justify-center">
                <Eye className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-extrabold">Our Vision</h3>
              <p className="text-slate-200 text-sm leading-relaxed">
                To be the most trusted sourcing and distribution partner in natural and proprietary pharmaceuticals, recognized nationwide for our uncompromising commitment to purity, reliable vendor partnerships, and the enhancement of human health.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 7. PARTNER MANUFACTURING INFRASTRUCTURE */}
      <section className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-14">
            <span className="text-xs font-bold text-[#2E3092] uppercase tracking-widest bg-[#EEF0FB] px-3.5 py-1 rounded-full border border-[#2E3092]/20 mb-3 inline-block">
              GMP Partner Facilities
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
              Partner Manufacturing Infrastructure
            </h2>
            <p className="text-slate-600 mt-2 max-w-xl mx-auto">
              Our partner facilities are engineered with sterile cleanrooms, automated dosage machinery, and controlled environmental zones.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {INFRASTRUCTURE_HIGHLIGHTS.map((inf, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.08 }}
                className="bg-white rounded-2xl p-6 border border-slate-200 shadow-xs"
              >
                <div className="w-10 h-10 rounded-xl bg-[#EEF0FB] text-[#2E3092] flex items-center justify-center mb-3 font-extrabold text-sm">
                  0{i + 1}
                </div>
                <h4 className="font-bold text-slate-900 text-sm mb-1.5">{inf.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{inf.desc}</p>
              </motion.div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="rounded-2xl overflow-hidden shadow-md h-56">
              <img src="/images/manufacturing.jpg" alt="Partner Manufacturing Plant" className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-md h-56">
              <img src="/images/lab.jpg" alt="Partner Quality Control Lab" className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
            </div>
            <div className="rounded-2xl overflow-hidden shadow-md h-56">
              <img src="/images/products.jpg" alt="Finished Formulations" className="w-full h-full object-cover hover:scale-105 transition-transform duration-300" />
            </div>
          </div>
        </div>
      </section>

      {/* 8. QUALITY & COMPLIANCE SECTION */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="text-center mb-14">
            <span className="text-xs font-bold text-[#39B54A] uppercase tracking-widest bg-[#EDF8EE] px-3.5 py-1 rounded-full border border-[#39B54A]/30 mb-3 inline-block">
              Zero-Tolerance Quality
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
              4-Stage Quality Assurance Protocol
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
            {[
              { stage: "Stage 1", title: "Raw Material Verification", desc: "Chromatographic identification, heavy metals, microbial limits, and botanical purity at partner units." },
              { stage: "Stage 2", title: "In-Process QC Audits", desc: "Continuous monitoring of granulation, tablet hardness, dissolution rate, and viscosity during batch runs." },
              { stage: "Stage 3", title: "Finished Batch Assay", desc: "Certificate of Analysis verification, active ingredient assay, and packaging seal integrity checks." },
              { stage: "Stage 4", title: "Stability & Shelf Life", desc: "Real-time stability validation ensuring formulations maintain full potency throughout shelf life." },
            ].map((st, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.35, delay: i * 0.08 }}
                className="p-5 rounded-2xl bg-slate-50 border border-slate-200"
              >
                <span className="text-xs font-extrabold text-[#2E3092] bg-[#EEF0FB] px-2.5 py-1 rounded-full border border-[#2E3092]/20 mb-3 inline-block">
                  {st.stage}
                </span>
                <h4 className="font-bold text-slate-900 text-sm mb-1.5">{st.title}</h4>
                <p className="text-xs text-slate-600 leading-relaxed">{st.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. DEPARTMENTS OVERVIEW */}
      <section className="py-20 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-14">
            <span className="text-xs font-bold text-[#2E3092] uppercase tracking-widest bg-[#EEF0FB] px-3.5 py-1 rounded-full border border-[#2E3092]/20 mb-3 inline-block">
              Organizational Divisions
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">
              Our Core Departments
            </h2>
          </div>

          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-4">
            {DEPARTMENTS.map((d, i) => {
              const Icon = d.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.92 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.06 }}
                  className="bg-white rounded-2xl p-5 border border-slate-200 text-center flex flex-col justify-between"
                >
                  <div>
                    <div className={`w-12 h-12 rounded-2xl ${d.bg} ${d.color} flex items-center justify-center mx-auto mb-3`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-slate-900 text-sm mb-1">{d.title}</h4>
                    <p className="text-xs text-slate-500 leading-relaxed">{d.desc}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 10. CTA SECTION */}
      <section className="py-20 bg-gradient-to-r from-[#1E2065] to-[#0E1033] text-white text-center">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            Why Partner With MODI LIFESCIENCE?
          </h2>
          <p className="text-slate-200 mb-8 text-base">
            From product sourcing to pan-India bulk supply — partner with a trusted distributor committed to clinical excellence, regulatory transparency, and punctual delivery.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/contact" className="px-8 py-3.5 bg-[#ED1C24] hover:bg-[#C41219] text-white font-bold rounded-xl shadow-lg shadow-[#ED1C24]/30 transition-all text-sm">
              Schedule a Discussion
            </Link>
            <Link to="/services" className="px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 backdrop-blur-md transition-all text-sm">
              Explore Contract Services
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

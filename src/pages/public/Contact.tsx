import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  MapPin, Phone, Mail, Send, MessageSquare, Clock,
  ShieldCheck, Headphones, Globe, ChevronDown, ChevronUp,
  Building2, Briefcase, FileText, MessageCircle
} from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

const DEPARTMENTS = [
  {
    icon: Briefcase,
    title: "Sales & Business Development",
    desc: "For product inquiries, pricing, bulk orders, and new business partnerships.",
    email: "sales@modilifescience.com",
    color: "blue",
  },
  {
    icon: Building2,
    title: "Contract Manufacturing",
    desc: "Discuss third-party manufacturing, custom formulation projects, and timelines.",
    email: "manufacturing@modilifescience.com",
    color: "emerald",
  },
  {
    icon: FileText,
    title: "Regulatory & Compliance",
    desc: "Drug licensing queries, regulatory dossier requests, and compliance documentation.",
    email: "regulatory@modilifescience.com",
    color: "purple",
  },
  {
    icon: Headphones,
    title: "Customer Support",
    desc: "General questions, order tracking, complaints, and after-sale assistance.",
    email: "support@modilifescience.com",
    color: "orange",
  },
];

const FAQS = [
  { q: "How soon will I receive a response after contacting you?", a: "We typically respond to all inquiries within 24–48 business hours. For urgent matters, please call or WhatsApp us directly at +91 63760 19655." },
  { q: "Can I visit the manufacturing facility?", a: "Yes, we welcome serious business partners for facility visits. Please schedule an appointment in advance through our contact form or by calling our office." },
  { q: "Do you offer product samples before bulk ordering?", a: "Absolutely. Sample development is part of our standard contract manufacturing workflow. Contact our sales team to initiate sample request." },
  { q: "What information should I provide when inquiring about contract manufacturing?", a: "Please share your product type, formulation details (if available), targeted pack size, approximate annual requirement, and any regulatory requirements (state, national, or export)." },
];

const colorMap: Record<string, string> = {
  blue: "bg-blue-100 text-blue-700 border-blue-200",
  emerald: "bg-emerald-100 text-emerald-700 border-emerald-200",
  purple: "bg-purple-100 text-purple-700 border-purple-200",
  orange: "bg-orange-100 text-orange-700 border-orange-200",
};

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [inquiry, setInquiry] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    await new Promise(r => setTimeout(r, 1200));
    toast.success('Message sent! We\'ll respond within 24 hours.', {
      duration: 5000,
      style: { borderRadius: '12px', background: '#064e3b', color: '#fff', fontWeight: 600 },
    });
    setName(''); setEmail(''); setPhone(''); setSubject(''); setMessage('');
    setSubmitting(false);
  };

  return (
    <div className="bg-slate-50 overflow-x-hidden">
      <Toaster position="top-right" />

      {/* 1. HERO WITH ANIMATED IMAGE & STAGGERED HEADLINE */}
      <section className="relative bg-gradient-to-br from-blue-950 via-blue-900 to-slate-900 text-white py-16 md:py-28 overflow-hidden min-h-[50vh] flex items-center">
        {/* Animated Background Image */}
        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="absolute inset-0 z-0 pointer-events-none"
        >
          <img
            src="/images/lab.jpg"
            alt="Quality Facility"
            className="w-full h-full object-cover object-center"
          />
          {/* Brand Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950/97 via-blue-900/88 to-blue-900/50" />
        </motion.div>

        <div className="absolute -top-32 right-0 w-96 h-96 bg-emerald-500/8 rounded-full blur-3xl pointer-events-none z-0" />
        
        <div className="container mx-auto px-4 text-center relative z-10 max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <span className="inline-flex items-center gap-1.5 py-1.5 px-4 rounded-full bg-emerald-500/20 border border-emerald-400/30 text-emerald-300 text-xs font-semibold uppercase tracking-wider mb-5 backdrop-blur-md">
              <ShieldCheck className="w-3.5 h-3.5" /> We're Here to Help
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="text-3xl sm:text-4xl md:text-6xl font-extrabold leading-tight mb-4 md:mb-5 tracking-tight"
          >
            Get in <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-300">Touch</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.38 }}
            className="text-base md:text-lg text-blue-100 max-w-2xl mx-auto leading-relaxed mb-6 md:mb-8"
          >
            Whether you're exploring contract manufacturing, placing a bulk order, or have a general question — our team at MODI LIFESCIENCE is ready to assist.
          </motion.p>

          {/* Hero trust badge row */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.5 }}
            className="flex flex-wrap items-center justify-center gap-3"
          >
            {[
              { icon: Clock, label: '24–48hr Response' },
              { icon: ShieldCheck, label: 'NDA Protected' },
              { icon: Globe, label: 'Pan-India Coverage' },
              { icon: Headphones, label: '24/7 Query Support' },
            ].map((b, i) => {
              const BadgeIcon = b.icon;
              return (
                <div key={i} className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/10 border border-white/20 backdrop-blur-sm">
                  <BadgeIcon className="w-3.5 h-3.5 text-emerald-400 flex-shrink-0" />
                  <span className="text-xs font-semibold text-white/90">{b.label}</span>
                </div>
              );
            })}
          </motion.div>
        </div>
      </section>

      {/* B2B PARTNERSHIP CALLOUT — Reference B reframed */}
      <section className="py-8 bg-slate-50">
        <div className="container mx-auto px-4 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="bg-gradient-to-r from-blue-900 to-blue-950 rounded-3xl p-8 md:p-10 flex flex-col md:flex-row items-center gap-6 shadow-2xl"
          >
            <div className="w-16 h-16 rounded-2xl bg-white/15 text-white flex items-center justify-center flex-shrink-0">
              <Building2 className="w-8 h-8" />
            </div>
            <div className="text-white flex-1 text-center md:text-left">
              <h3 className="text-xl md:text-2xl font-extrabold mb-1">Need Bulk Supply or a Manufacturing Partner?</h3>
              <p className="text-blue-200 text-sm leading-relaxed">
                We specialize in contract manufacturing, white-label pharma, and wholesale pharmaceutical supply across India. Send us your requirement — we respond within 24 hours.
              </p>
            </div>
            <a
              href="#contact-form"
              className="bg-emerald-500 hover:bg-emerald-400 text-white px-7 py-3 rounded-xl font-bold text-sm transition-all shadow-md flex-shrink-0 whitespace-nowrap"
            >
              Send an Inquiry
            </a>
          </motion.div>
        </div>
      </section>

      {/* 2. CONTACT FORM + INFO */}
      <section id="contact-form" className="py-20 bg-slate-50">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid lg:grid-cols-5 gap-12">

            {/* Left: Contact Info */}
            <div className="lg:col-span-2 space-y-8">
              <div>
                <h2 className="text-2xl font-extrabold text-slate-900 mb-2">Contact Information</h2>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Reach us via phone, email, or visit our registered office in Rajasthan, India. We respond to all inquiries within 24 business hours.
                </p>
              </div>

              <div className="space-y-5">
                {[
                  { icon: MapPin, title: "Registered Office", content: "Rajasthan, India\nCIN: U21003RJ2026PTC112321", color: "text-blue-600", bg: "bg-blue-50" },
                  { icon: Phone, title: "Phone Support", content: "+91 63760 19655", isLink: true, href: "tel:+916376019655", color: "text-blue-600", bg: "bg-blue-50" },
                  { icon: MessageCircle, title: "WhatsApp Business", content: "+91 63760 19655", isLink: true, href: "https://wa.me/916376019655?text=Hello%20MODI%20LIFESCIENCE", color: "text-emerald-600", bg: "bg-emerald-50" },
                  { icon: Mail, title: "Email", content: "info@modilifescience.com", isLink: true, href: "mailto:info@modilifescience.com", color: "text-purple-600", bg: "bg-purple-50" },
                  { icon: Clock, title: "Business Hours", content: "Mon – Sat: 9:00 AM – 6:00 PM IST\nResponse within 24–48 hours", color: "text-orange-600", bg: "bg-orange-50" },
                ].map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.4, delay: i * 0.08 }}
                      className="flex items-start gap-4 p-4 bg-white rounded-2xl border border-slate-200 shadow-xs"
                    >
                      <div className={`w-12 h-12 rounded-xl ${item.bg} ${item.color} flex items-center justify-center flex-shrink-0`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <h4 className="font-bold text-slate-900 text-sm">{item.title}</h4>
                        {item.isLink ? (
                          <a href={item.href} className="text-slate-600 text-sm hover:text-blue-600 transition-colors mt-0.5 block">
                            {item.content}
                          </a>
                        ) : (
                          <p className="text-slate-600 text-sm mt-0.5 whitespace-pre-line">{item.content}</p>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Social proof */}
              <div className="bg-gradient-to-br from-blue-900 to-slate-900 text-white rounded-2xl p-6 shadow-md">
                <div className="flex items-center gap-2 mb-3">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" />
                  <span className="text-sm font-bold">ISO 9001:2015 & GMP Certified</span>
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  All manufacturing, quality control, and compliance processes are certified under Indian and international standards.
                </p>
              </div>
            </div>

            {/* Right: Contact Form */}
            <div className="lg:col-span-3">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="bg-white rounded-3xl shadow-xl border border-slate-200 p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 rounded-xl bg-blue-600 text-white flex items-center justify-center">
                    <MessageSquare className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-extrabold text-slate-900">Send us a Message</h3>
                    <p className="text-xs text-slate-500">We'll get back to you within 24 hours</p>
                  </div>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Full Name *</label>
                      <input
                        type="text" required value={name} onChange={e => setName(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:bg-white focus:border-transparent outline-none transition-all"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Email Address *</label>
                      <input
                        type="email" required value={email} onChange={e => setEmail(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:bg-white focus:border-transparent outline-none transition-all"
                        placeholder="email@company.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Phone Number</label>
                      <input
                        type="tel" value={phone} onChange={e => setPhone(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:bg-white focus:border-transparent outline-none transition-all"
                        placeholder="+91 XXXXX XXXXX"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1.5">Inquiry Type *</label>
                      <select
                        value={inquiry} onChange={e => setInquiry(e.target.value)}
                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:bg-white focus:border-transparent outline-none transition-all"
                      >
                        <option>General Inquiry</option>
                        <option>Contract Manufacturing</option>
                        <option>Bulk Product Supply</option>
                        <option>Custom Formulation</option>
                        <option>Regulatory / Licensing</option>
                        <option>Distributor Partnership</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Subject *</label>
                    <input
                      type="text" required value={subject} onChange={e => setSubject(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:bg-white focus:border-transparent outline-none transition-all"
                      placeholder="Brief subject of your inquiry"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-1.5">Message *</label>
                    <textarea
                      required rows={4} value={message} onChange={e => setMessage(e.target.value)}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm focus:ring-2 focus:ring-blue-500 focus:bg-white focus:border-transparent outline-none transition-all resize-none"
                      placeholder="Describe your requirement in detail — product type, quantity, specifications, timelines..."
                    />
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    disabled={submitting}
                    className="w-full flex items-center justify-center gap-2.5 py-3.5 px-6 bg-gradient-to-r from-blue-600 to-blue-800 hover:from-blue-700 hover:to-blue-900 text-white rounded-xl font-bold text-sm shadow-lg shadow-blue-600/25 disabled:opacity-60 transition-all cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Sending Message...
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4" />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. DEPARTMENT ROUTING */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <span className="text-xs font-bold text-blue-700 uppercase tracking-widest bg-blue-50 px-3.5 py-1 rounded-full border border-blue-100 mb-3 inline-block">
              Right Contact, Right Away
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900">Contact by Department</h2>
            <p className="text-slate-600 mt-3 max-w-xl mx-auto">
              For faster routing, direct your inquiry to the most relevant department.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {DEPARTMENTS.map((dept, i) => {
              const Icon = dept.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                  className="bg-slate-50 hover:bg-white rounded-2xl p-6 border border-slate-200 hover:border-blue-200 hover:shadow-lg transition-all group"
                >
                  <div className={`w-12 h-12 rounded-xl ${colorMap[dept.color]} border flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-bold text-slate-900 text-sm mb-1.5">{dept.title}</h3>
                  <p className="text-xs text-slate-500 mb-4 leading-relaxed">{dept.desc}</p>
                  <a href={`mailto:${dept.email}`} className="text-xs font-semibold text-blue-600 hover:text-blue-700 flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5" /> {dept.email.split('@')[0]}@...
                  </a>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. MAP SECTION */}
      <section className="py-0">
        <div className="w-full h-72 bg-slate-200 relative overflow-hidden">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3556.9!2d75.7873!3d26.9124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x396db40b9e8de50b%3A0x90cb8c20a3a6da!2sJaipur%2C%20Rajasthan!5e0!3m2!1sen!2sin!4v1700000000000"
            className="w-full h-full border-0 grayscale hover:grayscale-0 transition-all duration-500"
            allowFullScreen
            loading="lazy"
            title="MODI LIFESCIENCE Location — Rajasthan, India"
          />
          <div className="absolute top-4 left-4 bg-white rounded-xl shadow-lg px-4 py-3 flex items-center gap-2 text-sm font-bold text-slate-800">
            <MapPin className="w-4 h-4 text-blue-600" />
            Rajasthan, India
          </div>
        </div>
      </section>

      {/* 5. RESPONSE INFO + SOCIAL PROOF STRIP */}
      <section className="py-12 bg-slate-50 border-y border-slate-200">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            {[
              { icon: Clock, title: "24–48 Hour Response", desc: "All inquiries acknowledged within business hours", color: "bg-blue-100 text-blue-700" },
              { icon: ShieldCheck, title: "NDA Protected", desc: "All formulation discussions covered under NDA", color: "bg-emerald-100 text-emerald-700" },
              { icon: Globe, title: "Pan-India Coverage", desc: "Supply and business operations across India", color: "bg-purple-100 text-purple-700" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: i * 0.08 }}
                  className="flex flex-col items-center gap-2"
                >
                  <div className={`w-12 h-12 rounded-full ${item.color} flex items-center justify-center`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <p className="font-bold text-slate-900 text-sm">{item.title}</p>
                  <p className="text-xs text-slate-500">{item.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. QUICK FAQ */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-extrabold text-slate-900">Common Questions</h2>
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
                    ? <ChevronUp className="w-5 h-5 text-blue-600 flex-shrink-0" />
                    : <ChevronDown className="w-5 h-5 text-slate-400 flex-shrink-0" />}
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

      {/* 7. CTA FINAL */}
      <section className="py-20 bg-gradient-to-r from-blue-900 to-slate-900 text-white">
        <div className="container mx-auto px-4 text-center max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
            Start a Conversation Today
          </h2>
          <p className="text-blue-100 mb-8 text-base">
            Ready to discuss your pharmaceutical manufacturing needs? Our team is standing by.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/services" className="px-8 py-3.5 bg-emerald-500 hover:bg-emerald-400 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/25 transition-all text-sm">
              Explore Our Services
            </Link>
            <Link to="/products" className="px-8 py-3.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 backdrop-blur-md transition-all text-sm">
              Browse Products
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

import React from 'react';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

export default function PublicLayout() {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  // Auto-close mobile menu on route change
  React.useEffect(() => {
    setIsMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Products', path: '/products' },
    { name: 'Services', path: '/services' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans text-brand-black relative bg-slate-50">
      {/* Top Bar */}
      <div className="bg-[#1E2065] text-white py-2 px-4 text-xs sm:text-sm hidden md:block border-b border-[#2E3092]/40">
        <div className="container mx-auto flex justify-between items-center">
          <div className="flex space-x-6">
            <a href="tel:+916376019655" className="flex items-center hover:text-[#29ABE2] transition-colors">
              <Phone className="w-3.5 h-3.5 mr-2 text-[#29ABE2]"/> +91 63760 19655
            </a>
            <a 
              href="https://wa.me/916376019655?text=Hello%20MODI%20LIFESCIENCE,%20I%20would%20like%20to%20inquire%20about%20your%20products%20and%20manufacturing%20services." 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center hover:text-[#39B54A] transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 mr-2 text-[#39B54A]"/> WhatsApp: +91 63760 19655
            </a>
            <a href="mailto:info@modilifescience.com" className="flex items-center hover:text-[#29ABE2] transition-colors">
              <Mail className="w-3.5 h-3.5 mr-2 text-[#29ABE2]"/> info@modilifescience.com
            </a>
          </div>
          <div className="flex items-center gap-2">
            <span className="inline-block w-2 h-2 rounded-full bg-[#39B54A] animate-pulse" />
            <span className="font-medium text-emerald-300">Partnered with GMP & ISO Certified Manufacturers</span>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="bg-white/95 backdrop-blur-md shadow-xs sticky top-0 z-50 border-b border-slate-100">
        <div className="container mx-auto px-4 py-2.5 sm:py-3 flex justify-between items-center">
          <Link to="/" className="flex items-center group">
            <img 
              src="/images/logo.png" 
              alt="MODI LIFESCIENCE PRIVATE LIMITED" 
              className="h-10 sm:h-12 w-auto object-contain transition-transform group-hover:scale-[1.02]"
              onError={(e: any) => {
                e.target.src = '/images/logo.svg';
              }}
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-7 font-medium text-sm">
            {navLinks.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`transition-colors py-1 relative ${
                    isActive
                      ? 'text-[#2E3092] font-bold'
                      : 'text-slate-600 hover:text-[#2E3092]'
                  }`}
                >
                  {item.name}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#ED1C24] rounded-full" />
                  )}
                </Link>
              );
            })}
            <a
              href="https://wa.me/916376019655?text=Hello%20MODI%20LIFESCIENCE,%20I%20would%20like%20to%20inquire%20about%20your%20products."
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#39B54A] hover:bg-[#2B8C39] text-white px-3.5 py-2 rounded-xl text-xs font-semibold transition-all shadow-sm flex items-center gap-1.5"
            >
              <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
            </a>
            <Link
              to="/admin/login"
              className="bg-[#2E3092] hover:bg-[#1F2066] text-white px-4 py-2 rounded-xl text-xs font-semibold transition-all shadow-md shadow-[#2E3092]/20 flex items-center gap-1.5"
            >
              Admin
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <a 
              href="tel:+916376019655" 
              className="p-2 text-[#39B54A] bg-[#EDF8EE] rounded-lg hover:bg-emerald-100 transition-colors"
              aria-label="Call Now"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button 
              className="text-slate-700 p-2 rounded-lg hover:bg-slate-100 transition-colors" 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label="Toggle Navigation Menu"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav Slide Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-xl">
            <div className="flex flex-col px-4 py-3 space-y-2 pb-6">
              {navLinks.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className="py-2.5 text-slate-800 font-medium border-b border-slate-50 flex items-center justify-between hover:text-[#2E3092]"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <span>{item.name}</span>
                </Link>
              ))}
              <div className="pt-2 flex flex-col gap-2">
                <a
                  href="https://wa.me/916376019655?text=Hello%20MODI%20LIFESCIENCE,%20I%20would%20like%20to%20inquire%20about%20your%20products."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-4 bg-[#39B54A] hover:bg-[#2B8C39] text-white text-center rounded-xl font-semibold text-sm flex items-center justify-center gap-2 shadow-sm"
                >
                  <MessageCircle className="w-4 h-4" /> WhatsApp Us (+91 63760 19655)
                </a>
                <a
                  href="tel:+916376019655"
                  className="py-2.5 px-4 bg-slate-100 text-slate-800 hover:bg-slate-200 text-center rounded-xl font-semibold text-sm flex items-center justify-center gap-2"
                >
                  <Phone className="w-4 h-4 text-[#2E3092]" /> Call Directly (+91 63760 19655)
                </a>
                <Link
                  to="/admin/login"
                  className="mt-1 py-2 px-4 bg-[#2E3092] hover:bg-[#1F2066] text-white text-center rounded-xl font-semibold text-xs"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Admin Portal
                </Link>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Sticky Floating WhatsApp Widget */}
      <aside 
        aria-label="Contact options"
        className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2"
      >
        <a
          href="https://wa.me/916376019655?text=Hello%20MODI%20LIFESCIENCE,%20I%20would%20like%20to%20inquire%20about%20your%20products%20and%20third-party%20manufacturing%20services."
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-center gap-2.5 bg-[#39B54A] hover:bg-[#2B8C39] text-white pl-4 pr-4 sm:pr-5 py-3 rounded-full shadow-2xl hover:shadow-[#39B54A]/50 transition-all hover:scale-105 border-2 border-white/40"
          aria-label="Chat on WhatsApp with MODI LIFESCIENCE"
        >
          <span className="relative flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-white"></span>
          </span>
          <MessageCircle className="w-6 h-6 fill-white text-[#39B54A]" />
          <span className="text-xs sm:text-sm font-bold tracking-wide hidden xs:inline sm:inline">WhatsApp Us</span>
        </a>
      </aside>

      {/* Footer */}
      <footer className="bg-[#12133D] text-white pt-16 pb-8 border-t border-[#2E3092]/30">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="mb-4">
              <div className="inline-block bg-white p-2.5 rounded-xl shadow-md">
                <img 
                  src="/images/logo.png" 
                  alt="MODI LIFESCIENCE PRIVATE LIMITED" 
                  className="h-10 w-auto object-contain"
                />
              </div>
            </div>
            <p className="text-slate-300 text-sm mb-6 leading-relaxed">
              Trusted sourcing and marketing partner for authentic Allopathic, Herbal, and Ayurvedic medicines, partnering exclusively with GMP-certified manufacturers.
            </p>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <span className="w-2 h-2 rounded-full bg-[#39B54A]"></span>
              <span>CIN: U21003RJ2026PTC112321</span>
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-5 border-b border-[#2E3092] pb-2 inline-block">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-slate-300 text-sm">
              <li><Link to="/" className="hover:text-[#29ABE2] transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-[#29ABE2] transition-colors">About Us</Link></li>
              <li><Link to="/products" className="hover:text-[#29ABE2] transition-colors">Products Catalogue</Link></li>
              <li><Link to="/services" className="hover:text-[#29ABE2] transition-colors">Our Services</Link></li>
              <li><Link to="/contact" className="hover:text-[#29ABE2] transition-colors">Contact Us</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-5 border-b border-[#2E3092] pb-2 inline-block">
              Our Services
            </h3>
            <ul className="space-y-2.5 text-slate-300 text-sm">
              <li>Allopathic Formulations</li>
              <li>Ayurvedic & Herbal Medicines</li>
              <li>Contract Sourcing & Supply</li>
              <li>Quality Assurance & Verification</li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white mb-5 border-b border-[#2E3092] pb-2 inline-block">
              Contact Info
            </h3>
            <ul className="space-y-3.5 text-slate-300 text-sm">
              <li className="flex items-start">
                <MapPin className="w-5 h-5 mr-3 text-[#29ABE2] flex-shrink-0 mt-0.5" />
                <span>Rajasthan, India</span>
              </li>
              <li className="flex items-center">
                <Phone className="w-5 h-5 mr-3 text-[#29ABE2] flex-shrink-0" />
                <a href="tel:+916376019655" className="hover:text-[#29ABE2] transition-colors">+91 63760 19655</a>
              </li>
              <li className="flex items-center">
                <MessageCircle className="w-5 h-5 mr-3 text-[#39B54A] flex-shrink-0" />
                <a 
                  href="https://wa.me/916376019655?text=Hello%20MODI%20LIFESCIENCE" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="hover:text-[#39B54A] transition-colors"
                >
                  WhatsApp: +91 63760 19655
                </a>
              </li>
              <li className="flex items-center">
                <Mail className="w-5 h-5 mr-3 text-[#29ABE2] flex-shrink-0" />
                <a href="mailto:info@modilifescience.com" className="hover:text-[#29ABE2] transition-colors">info@modilifescience.com</a>
              </li>
            </ul>
          </div>
        </div>

        <div className="container mx-auto px-4 pt-8 border-t border-slate-800/80 text-center text-slate-400 text-xs">
          <p className="mb-2">&copy; {new Date().getFullYear()} MODI LIFESCIENCE PRIVATE LIMITED. All rights reserved.</p>
          <p>
            Website designed and maintained by <a href="https://startupindia.biz" target="_blank" rel="noopener noreferrer" className="text-[#29ABE2] hover:underline">Startup India Business</a>
          </p>
        </div>
      </footer>
    </div>
  );
}

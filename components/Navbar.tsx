
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Lock } from 'lucide-react';
import { NAV_LINKS } from '../constants';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menu when location changes
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  // Lock body scroll when menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  return (
    <>
      {/* Main Navbar */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-400 ${
          isScrolled ? 'py-3 glass shadow-lg backdrop-blur-md' : 'py-5 bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between relative z-[110]">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-300">
              <span className="text-white font-bold text-xl">O</span>
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-900">OCR <span className="text-blue-600">CPA</span></span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {NAV_LINKS.map((link) => (
              <div key={link.path} className="relative group">
                {link.locked ? (
                  <div className="flex items-center space-x-1 text-slate-300 cursor-not-allowed group">
                    <span className="text-sm font-medium">{link.label}</span>
                    <Lock size={12} />
                    <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                      Coming Soon
                    </div>
                  </div>
                ) : (
                  <Link
                    to={link.path}
                    className={`text-sm font-medium transition-colors hover:text-blue-600 ${
                      location.pathname === link.path ? 'text-blue-600' : 'text-slate-600'
                    }`}
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
            <Link 
              to="/contact" 
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg shadow-blue-500/25"
            >
              Get Started
            </Link>
          </div>

          {/* Mobile Toggle Button */}
          <button 
            className={`md:hidden p-2 rounded-lg transition-colors focus:outline-none relative z-[200] ${
              isOpen ? 'text-slate-900 hover:bg-slate-100' : 'text-slate-900 hover:bg-slate-50'
            }`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label={isOpen ? "Close Menu" : "Open Menu"}
          >
            {isOpen ? <X size={32} /> : <Menu size={32} />}
          </button>
        </div>
      </nav>

      {/* Full-Screen Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-white z-[90] md:hidden transition-all duration-400 ease-in-out ${
          isOpen ? 'translate-y-0 opacity-100 pointer-events-auto' : '-translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <div className="h-full w-full flex flex-col pt-24 pb-12 px-8 overflow-y-auto">
          <div className="flex flex-col space-y-4 items-center justify-center flex-grow">
            {NAV_LINKS.map((link, idx) => (
              <div 
                key={link.path}
                className={`w-full text-center transition-all duration-600 transform ${
                  isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${idx * 60}ms` }}
              >
                {link.locked ? (
                  <div className="flex items-center justify-center space-x-3 text-slate-200 cursor-not-allowed select-none py-2">
                    <span className="text-3xl font-black uppercase tracking-[0.2em]">{link.label}</span>
                    <Lock size={20} className="text-slate-200" />
                  </div>
                ) : (
                  <Link
                    to={link.path}
                    className={`text-4xl font-black uppercase tracking-[0.15em] transition-all block py-2 active:scale-95 ${
                      location.pathname === link.path ? 'text-blue-600' : 'text-slate-900 hover:text-blue-500'
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                )}
              </div>
            ))}
          </div>
          
          <div className={`mt-auto pt-10 transition-all duration-600 delay-300 transform ${
            isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <Link 
              to="/contact" 
              className="block w-full max-w-sm mx-auto text-center bg-blue-600 text-white py-5 rounded-2xl font-bold text-xl shadow-[0_10px_30px_rgba(37,99,235,0.2)] active:scale-95 transition-transform"
              onClick={() => setIsOpen(false)}
            >
              Contact Us Today
            </Link>
            <p className="text-slate-400 text-center mt-6 text-sm font-medium tracking-widest uppercase">
              Innovation in Accounting
            </p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;

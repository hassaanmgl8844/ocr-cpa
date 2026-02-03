import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram, ArrowUpRight } from 'lucide-react';
import { CONTACT_INFO, NAV_LINKS } from '../constants';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-50 border-t border-slate-100 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
        <div className="space-y-6">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-xl">O</span>
            </div>
            <span className="text-2xl font-bold tracking-tight text-slate-900">OCR <span className="text-blue-500">CPA</span></span>
          </Link>
          <p className="text-slate-600 leading-relaxed max-w-xs">
            Exceeding expectations through strategic financial guidance and innovative accounting solutions since 1998.
          </p>
          <div className="flex space-x-4">
            {[Facebook, Twitter, Linkedin, Instagram].map((Icon, idx) => (
              <a key={idx} href="#" className="w-10 h-10 rounded-full glass flex items-center justify-center text-slate-500 hover:text-blue-600 hover:border-blue-600/30 transition-all bg-white shadow-sm">
                <Icon size={18} />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-slate-900 font-bold mb-6">Quick Links</h4>
          <ul className="space-y-4">
            {NAV_LINKS.filter(l => !l.locked).map(link => (
              <li key={link.path}>
                <Link to={link.path} className="text-slate-600 hover:text-blue-600 flex items-center group">
                  <ArrowUpRight size={14} className="mr-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-slate-900 font-bold mb-6">Services</h4>
          <ul className="space-y-4">
            {['Tax Prep', 'Audit', 'Planning', 'Consulting'].map(item => (
              <li key={item}>
                <Link to="/services" className="text-slate-600 hover:text-blue-600 flex items-center group">
                  <ArrowUpRight size={14} className="mr-2 opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all" />
                  {item}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="text-slate-900 font-bold mb-6">Contact Info</h4>
          <ul className="space-y-4 text-slate-600">
            <li>{CONTACT_INFO.address}</li>
            <li>{CONTACT_INFO.phone}</li>
            <li>{CONTACT_INFO.email}</li>
            <li>{CONTACT_INFO.hours}</li>
          </ul>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto border-t border-slate-200 mt-20 pt-8 flex flex-col md:flex-row justify-between items-center text-slate-500 text-sm">
        <p>&copy; {new Date().getFullYear()} OCR CPA. All rights reserved.</p>
        <div className="flex space-x-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-slate-900">Privacy Policy</a>
          <a href="#" className="hover:text-slate-900">Terms of Service</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
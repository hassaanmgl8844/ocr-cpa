
import React from 'react';
import { Mail, Phone, MapPin, Send, MessageCircle } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import { CONTACT_INFO } from '../constants';

const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Message sent! (Prototype simulation)");
  };

  return (
    <div className="pt-32 pb-20">
      <section className="px-6 mb-20">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <AnimatedSection direction="down">
            <h1 className="text-5xl md:text-7xl font-black text-slate-900">Get In <span className="gradient-text">Touch</span></h1>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <p className="text-xl text-slate-600 leading-relaxed">
              Have a question or ready to scale your business? Our team is standing by to provide the clarity you need.
            </p>
          </AnimatedSection>
        </div>
      </section>

      <section className="px-6 py-12">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Contact Details */}
          <div className="space-y-8">
            <AnimatedSection direction="right" className="space-y-6">
              <div className="glass p-8 rounded-3xl space-y-4 hover:border-blue-200 transition-all duration-200 bg-white shadow-sm border-slate-100 hover:shadow-md">
                <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600 mb-6">
                  <MapPin size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Visit Our Office</h3>
                <p className="text-slate-600 leading-relaxed">{CONTACT_INFO.address}</p>
              </div>

              <div className="glass p-8 rounded-3xl space-y-4 hover:border-purple-200 transition-all duration-200 bg-white shadow-sm border-slate-100 hover:shadow-md">
                <div className="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center text-purple-600 mb-6">
                  <Mail size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Email Us</h3>
                <p className="text-slate-600 leading-relaxed">{CONTACT_INFO.email}</p>
              </div>

              <div className="glass p-8 rounded-3xl space-y-4 hover:border-green-200 transition-all duration-200 bg-white shadow-sm border-slate-100 hover:shadow-md">
                <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center text-green-600 mb-6">
                  <Phone size={24} />
                </div>
                <h3 className="text-xl font-bold text-slate-900">Call Us</h3>
                <p className="text-slate-600 leading-relaxed">{CONTACT_INFO.phone}</p>
              </div>
            </AnimatedSection>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <AnimatedSection direction="left" delay={150}>
              <form onSubmit={handleSubmit} className="glass p-8 md:p-12 rounded-3xl border-slate-200 space-y-6 bg-white shadow-xl">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 ml-1">Full Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="John Doe" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-all duration-200"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-semibold text-slate-700 ml-1">Email Address</label>
                    <input 
                      type="email" 
                      required
                      placeholder="john@example.com" 
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-all duration-200"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 ml-1">Subject</label>
                  <select className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-slate-900 focus:outline-none focus:border-blue-500 transition-all duration-200">
                    <option>Business Tax Inquiry</option>
                    <option>Personal Wealth Planning</option>
                    <option>Audit Services</option>
                    <option>Other Inquiry</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-700 ml-1">Message</label>
                  <textarea 
                    rows={5}
                    required
                    placeholder="How can we help you today?" 
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 transition-all duration-200 resize-none"
                  ></textarea>
                </div>
                <button 
                  type="submit"
                  className="w-full py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold text-lg transition-all duration-200 shadow-xl shadow-blue-500/20 flex items-center justify-center group active:scale-95"
                >
                  Send Message <Send size={20} className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-200" />
                </button>
              </form>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="px-6 py-20">
        <AnimatedSection className="max-w-7xl mx-auto" direction="up">
          <div className="relative glass h-[500px] rounded-[3rem] overflow-hidden group border-slate-100 bg-white shadow-2xl">
            <div className="absolute inset-0 bg-slate-50 flex flex-col items-center justify-center space-y-6 text-center">
              <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 animate-pulse">
                <MapPin size={40} />
              </div>
              <div>
                <h4 className="text-2xl font-bold text-slate-900 mb-2">Interactive Map Simulation</h4>
                <p className="text-slate-500">Integrating with Google Maps for final production...</p>
              </div>
            </div>
            {/* Parallax layer placeholder */}
            <div className="absolute inset-0 bg-[url('https://picsum.photos/seed/map/1200/800')] opacity-30 transition-transform duration-700 group-hover:scale-105 pointer-events-none"></div>
            
            <div className="absolute bottom-10 right-10 glass p-6 rounded-2xl shadow-2xl max-w-xs z-10 border-white bg-white/90">
              <h5 className="text-slate-900 font-bold mb-2">Main Headquarters</h5>
              <p className="text-slate-600 text-sm">Open for in-person meetings by appointment only.</p>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
};

export default Contact;

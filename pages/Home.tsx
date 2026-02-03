
import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown, CheckCircle } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import ServiceCard from '../components/ServiceCard';
import { SERVICES, STATS } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-100/50 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-100/50 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.05]"></div>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
          <AnimatedSection className="space-y-8" direction="right">
            <div className="inline-flex items-center space-x-2 px-4 py-2 glass rounded-full border-blue-200">
              <span className="w-2 h-2 bg-blue-600 rounded-full animate-ping"></span>
              <span className="text-blue-600 text-xs font-bold uppercase tracking-widest">Innovation in Accounting</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold leading-tight text-slate-900">
              Exceeding <span className="gradient-text">Expectations</span> One Client at a Time.
            </h1>
            <p className="text-xl text-slate-600 leading-relaxed max-w-xl">
              Modern tax solutions, strategic financial planning, and expert consulting. OCR CPA empowers your business to reach new heights with precision and trust.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link 
                to="/services" 
                className="px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold transition-all duration-300 shadow-xl shadow-blue-500/25 flex items-center justify-center group"
              >
                View Services <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" size={20} />
              </Link>
              <Link 
                to="/contact" 
                className="px-8 py-4 glass hover:bg-slate-50 text-slate-900 rounded-full font-bold transition-all duration-300 flex items-center justify-center border-slate-200"
              >
                Contact Specialist
              </Link>
            </div>
          </AnimatedSection>
          
          <AnimatedSection className="relative" direction="left" delay={200}>
            <div className="relative glass p-4 rounded-3xl border-slate-200 overflow-hidden shadow-2xl bg-white/50">
              <img 
                src="https://picsum.photos/seed/accounting/800/1000" 
                alt="Tech Financial Analysis" 
                className="rounded-2xl w-full object-cover transform hover:scale-105 transition-transform duration-700 h-[500px]"
              />
              <div className="absolute bottom-10 left-10 glass p-6 rounded-2xl border-white shadow-xl max-w-xs animate-bounce-slow bg-white/80">
                <div className="flex items-center space-x-3 mb-2">
                  <div className="w-10 h-10 bg-green-500/10 rounded-full flex items-center justify-center text-green-600">
                    <CheckCircle size={24} />
                  </div>
                  <span className="text-slate-900 font-bold">100% Secure</span>
                </div>
                <p className="text-slate-600 text-sm italic">"The most professional team we have worked with in 15 years."</p>
              </div>
            </div>
          </AnimatedSection>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-400 animate-bounce cursor-pointer">
          <ChevronDown size={32} />
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((stat, idx) => (
              <AnimatedSection key={idx} className="text-center space-y-2 p-8 glass rounded-3xl bg-white shadow-sm" delay={idx * 100} direction="up">
                <h3 className="text-4xl md:text-5xl font-black text-slate-900">{stat.value}</h3>
                <p className="text-blue-600 font-semibold uppercase tracking-widest text-xs">{stat.label}</p>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <AnimatedSection className="max-w-2xl" direction="right">
              <h2 className="text-4xl md:text-5xl font-bold text-slate-900 mb-6">Our Expertise</h2>
              <p className="text-slate-600 text-lg leading-relaxed">
                From basic bookkeeping to complex international tax structures, our team offers the specialized knowledge required to navigate today's economic climate.
              </p>
            </AnimatedSection>
            <AnimatedSection direction="left">
              <Link to="/services" className="text-blue-600 font-bold flex items-center hover:text-blue-700 group transition-colors duration-300">
                Browse All Services <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-300" size={20} />
              </Link>
            </AnimatedSection>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.slice(0, 6).map((service, idx) => (
              <AnimatedSection key={service.id} delay={idx * 75}>
                <ServiceCard service={service} index={idx} />
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-32 px-6 relative overflow-hidden bg-slate-50/50">
        <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-[150px]"></div>
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <AnimatedSection direction="right">
            <div className="relative">
              <img 
                src="https://picsum.photos/seed/mission/800/800" 
                alt="Our Team" 
                className="rounded-3xl shadow-2xl relative z-10"
              />
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-blue-100 rounded-full blur-3xl -z-0"></div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-purple-100 rounded-full blur-3xl -z-0"></div>
            </div>
          </AnimatedSection>

          <AnimatedSection className="space-y-8" direction="left" delay={150}>
            <h2 className="text-4xl md:text-5xl font-bold text-slate-900">The OCR CPA <span className="text-blue-600">Mission</span></h2>
            <p className="text-slate-600 text-lg leading-relaxed">
              We believe that financial management shouldn't be a burden, but a blueprint for success. Our mission is to provide clear, actionable insights that help businesses and individuals thrive in a rapidly evolving marketplace.
            </p>
            <ul className="space-y-4">
              {[
                'Integrity in every transaction',
                'Forward-thinking financial strategies',
                'Unwavering commitment to client goals',
                '24/7 Digital portal access'
              ].map((item, idx) => (
                <li key={idx} className="flex items-center space-x-4 text-slate-900 font-medium">
                  <div className="w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                    <CheckCircle size={16} />
                  </div>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <button className="px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-full font-bold transition-all duration-300 shadow-lg active:scale-95">
              Read Our Full Story
            </button>
          </AnimatedSection>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-6">
        <AnimatedSection className="max-w-5xl mx-auto rounded-[3rem] overflow-hidden relative group shadow-2xl" direction="up">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600 to-indigo-700 transition-transform duration-500 group-hover:scale-105"></div>
          <div className="relative z-10 p-12 md:p-20 flex flex-col items-center text-center space-y-10">
            <h2 className="text-4xl md:text-6xl font-black text-white leading-tight">
              Ready to modernize your <br /> financial presence?
            </h2>
            <p className="text-blue-50 text-xl max-w-2xl opacity-90">
              Join thousands of clients who trust OCR CPA with their legacy. Start your journey toward financial freedom today.
            </p>
            <div className="flex flex-col sm:flex-row gap-6">
              <Link 
                to="/contact" 
                className="px-12 py-5 bg-white text-blue-900 rounded-full font-bold text-lg hover:bg-blue-50 transition-all duration-300 shadow-2xl hover:scale-105 active:scale-95"
              >
                Get a Free Quote
              </Link>
              <Link 
                to="/services" 
                className="px-12 py-5 bg-transparent border-2 border-white/30 text-white rounded-full font-bold text-lg hover:bg-white/10 transition-all duration-300 active:scale-95"
              >
                Browse Services
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
};

export default Home;

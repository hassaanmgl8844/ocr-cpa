
import React from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import AnimatedSection from '../components/AnimatedSection';
import ServiceCard from '../components/ServiceCard';
import { SERVICES } from '../constants';

const Services: React.FC = () => {
  return (
    <div className="pt-32 pb-20">
      {/* Page Header */}
      <section className="px-6 mb-20 relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-blue-100/30 blur-[100px] pointer-events-none"></div>
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <AnimatedSection direction="down">
            <h1 className="text-5xl md:text-7xl font-black text-slate-900">Our <span className="gradient-text">Services</span></h1>
          </AnimatedSection>
          <AnimatedSection delay={100}>
            <p className="text-xl text-slate-600 leading-relaxed">
              Tailored financial expertise for modern businesses. We combine years of traditional CPA experience with the latest tech-driven advisory to help you scale efficiently.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Main Grid */}
      <section className="px-6 py-20">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => (
            <AnimatedSection key={service.id} delay={idx * 50} direction="up">
              <ServiceCard service={service} index={idx} />
            </AnimatedSection>
          ))}
        </div>
      </section>

      {/* Why Choose Us Highlight */}
      <section className="px-6 py-32 bg-slate-50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <AnimatedSection direction="right">
            <h2 className="text-4xl font-bold text-slate-900 mb-8">What makes us <br /> different?</h2>
            <div className="space-y-6">
              {[
                { title: 'Advanced Technology', desc: 'We use cloud-based AI accounting software to provide real-time updates.' },
                { title: 'Global Outlook', desc: 'Expertise in both local state compliance and international tax laws.' },
                { title: 'Personal Relationship', desc: 'You aren’t just a file; you have a dedicated lead accountant who knows your name.' }
              ].map((item, idx) => (
                <div key={idx} className="glass p-6 rounded-2xl border-slate-200 hover:border-blue-300 transition-all duration-200 bg-white shadow-sm hover:shadow-md cursor-default">
                  <h4 className="text-blue-600 font-bold mb-2 flex items-center">
                    <Sparkles size={18} className="mr-2" /> {item.title}
                  </h4>
                  <p className="text-slate-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>
          <AnimatedSection direction="left" className="relative h-[600px]" delay={100}>
            <div className="absolute inset-0 bg-blue-100/50 rounded-full blur-[100px] animate-pulse"></div>
            <img 
              src="https://picsum.photos/seed/tech/800/1200" 
              alt="Data Analysis" 
              className="rounded-3xl shadow-2xl h-full w-full object-cover relative z-10 transform hover:scale-[1.02] transition-transform duration-500"
            />
          </AnimatedSection>
        </div>
      </section>

      {/* CTA Bottom */}
      <section className="px-6 py-24 text-center">
        <AnimatedSection direction="up">
          <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-8">Ready to get started?</h2>
          <button className="px-10 py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-full font-bold text-lg shadow-xl shadow-blue-500/20 transition-all duration-200 flex items-center mx-auto group active:scale-95">
            Book a Free Consultation <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform duration-200" size={20} />
          </button>
        </AnimatedSection>
      </section>
    </div>
  );
};

export default Services;


import React from 'react';
import * as LucideIcons from 'lucide-react';
import { Service } from '../types';

interface ServiceCardProps {
  service: Service;
  index: number;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  // @ts-ignore
  const IconComponent = LucideIcons[service.icon] || LucideIcons.Calculator;

  return (
    <div className="group glass p-8 rounded-3xl transition-all duration-400 hover:scale-[1.03] hover:shadow-2xl hover:shadow-blue-500/10 hover:border-blue-500/30 bg-white/40 shadow-sm">
      <div className="w-14 h-14 bg-gradient-to-br from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center text-white mb-6 group-hover:rotate-6 transition-transform duration-400">
        <IconComponent size={28} />
      </div>
      <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-blue-600 transition-colors duration-300">
        {service.title}
      </h3>
      <p className="text-slate-600 leading-relaxed">
        {service.description}
      </p>
      <div className="mt-6 flex items-center text-blue-600 font-semibold text-sm opacity-0 group-hover:opacity-100 transition-all translate-x-2 group-hover:translate-x-0 duration-300">
        Learn More <LucideIcons.ArrowRight size={16} className="ml-2" />
      </div>
    </div>
  );
};

export default ServiceCard;

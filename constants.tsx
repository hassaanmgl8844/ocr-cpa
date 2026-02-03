
import React from 'react';
import { 
  BarChart3, 
  ShieldCheck, 
  Calculator, 
  Briefcase, 
  Users, 
  FileText,
  TrendingUp,
  Globe
} from 'lucide-react';
import { Service, Stat, NavLink } from './types';

export const NAV_LINKS: NavLink[] = [
  { label: 'Home', path: '/', locked: false },
  { label: 'Services', path: '/services', locked: false },
  { label: 'About', path: '/about', locked: true },
  { label: 'Team', path: '/team', locked: true },
  { label: 'Careers', path: '/careers', locked: true },
  { label: 'Contact', path: '/contact', locked: false },
];

export const SERVICES: Service[] = [
  {
    id: 'tax-prep',
    title: 'Tax Preparation',
    description: 'Comprehensive tax solutions for individuals and corporations, ensuring compliance while maximizing your financial returns.',
    icon: 'Calculator'
  },
  {
    id: 'financial-planning',
    title: 'Financial Planning',
    description: 'Personalized wealth management strategies designed to secure your financial future and reach your long-term goals.',
    icon: 'TrendingUp'
  },
  {
    id: 'audit-assurance',
    title: 'Audit & Assurance',
    description: 'Delivering transparency and trust through meticulous auditing services that reflect the true health of your business.',
    icon: 'ShieldCheck'
  },
  {
    id: 'business-consulting',
    title: 'Business Consulting',
    description: 'Expert advice to streamline operations, enhance profitability, and navigate the complex modern business landscape.',
    icon: 'Briefcase'
  },
  {
    id: 'payroll-services',
    title: 'Payroll Solutions',
    description: 'Efficient and accurate payroll management systems tailored to the unique needs of your growing workforce.',
    icon: 'Users'
  },
  {
    id: 'bookkeeping',
    title: 'Bookkeeping',
    description: 'Organized financial record-keeping that provides real-time insights into your cash flow and financial standing.',
    icon: 'FileText'
  },
  {
    id: 'estate-trust',
    title: 'Estate & Trust',
    description: 'Dedicated guidance for asset protection and succession planning to preserve your legacy for generations.',
    icon: 'Globe'
  },
  {
    id: 'it-advisory',
    title: 'IT Advisory',
    description: 'Leveraging technology to optimize your accounting workflows and safeguard your sensitive financial data.',
    icon: 'BarChart3'
  }
];

export const STATS: Stat[] = [
  { label: 'Years of Excellence', value: '25+' },
  { label: 'Active Clients', value: '1000+' },
  { label: 'Professional Staff', value: '50+' },
  { label: 'States Served', value: '15+' },
];

export const CONTACT_INFO = {
  address: "123 Business Plaza, Suite 400, Financial District, CA 90210",
  phone: "(555) 123-4567",
  email: "info@ocrcpa.com",
  hours: "Mon - Fri: 8:00 AM - 6:00 PM"
};

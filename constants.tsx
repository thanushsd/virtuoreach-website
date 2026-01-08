
import React from 'react';
import { Layout, Search, Code, Palette, TrendingUp, BarChart3, Globe, Zap, Cpu } from 'lucide-react';
import { Service, Project, Testimonial } from './types';

export const SERVICES: Service[] = [
  {
    id: 'product-engineering',
    title: 'Product Engineering',
    description: 'Engineering complex, scalable architectures and technical infrastructures for robust digital products.',
    icon: 'Cpu',
    features: ['System Architecture', 'Cloud Infrastructure', 'API Ecosystems' , 'API Ecosystems']
  },
  {
    id: 'web-development',
    title: 'Web Development',
    description: 'High-performance, ultra-responsive web applications built using cutting-edge modern frameworks.',
    icon: 'Code',
    features: ['React & Next.js', 'Custom E-commerce', 'Performance Optimization']
  },
  {
    id: 'ui-ux-design',
    title: 'UI / UX Design',
    description: 'Human-centric interfaces engineered for maximum conversion and deep user engagement.',
    icon: 'Palette',
    features: ['Visual Interface Design', 'UX Research', 'Rapid Prototyping']
  },
  {
    id: 'digital-marketing-seo',
    title: 'Digital Marketing & SEO',
    description: 'Data-driven growth strategies and technical search optimization for total market dominance.',
    icon: 'TrendingUp',
    features: ['Growth Hacking', 'Technical SEO Audit', 'Performance Ads']
  }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'POS & ERP',
    category: 'Finance',
    image: 'https://images.unsplash.com/photo-1551288049-bbda38a5f9a2?q=80&w=2070&auto=format&fit=crop',
    description: 'End-to-end POS and ERP system development integrating inventory, sales, and customer management.'
  },
  {
    id: '2',
    title: 'Sparkling Tours Website',
    category: 'Travel & Tourism',
    image: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2070&auto=format&fit=crop',
    description: 'Responsive website redesign and booking system for a leading travel agency.'
  },
  
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'CEO',
    company: 'Skyline Ventures',
    content: 'VirtuoReach transformed our digital presence. Their attention to ROI is unmatched in the agency world.',
    avatar: 'https://i.pravatar.cc/150?u=sarah'
  },
  {
    id: '2',
    name: 'James Wilson',
    role: 'Marketing Director',
    company: 'Global Stream',
    content: 'The technical SEO expertise at VirtuoReach helped us outrank our competitors in just 4 months.',
    avatar: 'https://i.pravatar.cc/150?u=james'
  }
];

import { Layout, Search, Code, Palette, TrendingUp, BarChart3, Globe, Zap, Cpu } from 'lucide-react';
import { Service, Project, Testimonial } from './types';

export const SERVICES: Service[] = [
  {
    id: 'product-engineering',
    title: 'Product Engineering',
    description: 'Engineering complex, scalable architectures and technical infrastructures for robust digital products.',
    icon: 'Cpu',
    features: ['Custom solutions', 'System Architecture', 'Cloud Infrastructure', 'API Ecosystems'],
    image: 'dist/assets/images/pe.webp', // add actual image path
    link: '/services/web-development',               // internal page link
    buttonText: 'Explore Product Engineering'           // custom button text
  },
  {
    id: 'web-development',
    title: 'Web Development',
    description: 'High-performance, ultra-responsive web applications built using cutting-edge modern frameworks.',
    icon: 'Code',
    features: ['Wordpress & Webflow', 'E-commerce Solutions', 'React & Next.js'],
    image: 'dist/assets/images/web.webp',
    link: '/services/web-development',
    buttonText: 'Explore Web Development'
  },
  {
    id: 'ui-ux-design',
    title: 'UI / UX Design',
    description: 'Human-centric interfaces engineered for maximum conversion and deep user engagement.',
    icon: 'Palette',
    features: ['Custom Interface Design', 'UX Research', 'Rapid Prototyping'],
    image: 'dist/assets/images/ui.webp',
    link: '/services/ui-ux-design',
    buttonText: 'Explore UI/UX Design'
  },
  {
    id: 'digital-marketing-seo',
    title: 'Digital Marketing & SEO',
    description: 'Data-driven growth strategies and technical search optimization for total market dominance.',
    icon: 'TrendingUp',
    features: ['Growth Hacking', 'Technical SEO Audit', 'Performance Ads'],
    image: 'dist/assets/images/seo.webp',
    link: 'https://virtuoreach.com/digital-marketing', // external link example
    buttonText: 'Visit Digital Marketing'
  }
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'POS & ERP',
    category: 'Finance',
    image: 'dist/assets/images/pos.webp',
    description: 'End-to-end POS and ERP system development integrating inventory, sales, and customer management.',
    link: '/projects/pos-erp',        // internal project page
    buttonText: 'Explore POS & ERP'   // custom button text
  },
  {
    id: '2',
    title: 'Sparkling Tours Website',
    category: 'Travel & Tourism',
    image: 'dist/assets/images/trav.jpg',
    description: 'Responsive website redesign and booking system for a leading travel agency.',
    link: 'https://sparklingtourslk.com', // external link
    buttonText: 'Visit Sparkling Tours'
  }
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
  },
  {
    id: '3',
    name: 'James Wilson',
    role: 'Marketing Director',
    company: 'Global Stream',
    content: 'The technical SEO expertise at VirtuoReach helped us outrank our competitors in just 4 months.',
    avatar: 'https://i.pravatar.cc/150?u=james3'
  },
  {
    id: '4',
    name: 'James Wilson',
    role: 'Marketing Director',
    company: 'Global Stream',
    content: 'The technical SEO expertise at VirtuoReach helped us outrank our competitors in just 4 months.',
    avatar: 'https://i.pravatar.cc/150?u=james4'
  },
  {
    id: '5',
    name: 'James Wilson',
    role: 'Marketing Director',
    company: 'Global Stream',
    content: 'The technical SEO expertise at VirtuoReach helped us outrank our competitors in just 4 months.',
    avatar: 'https://i.pravatar.cc/150?u=james5'
  }
];

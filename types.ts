
export interface Service {
  buttonText: string;
  link: any;
  image: string;
  id: string;
  title: string;
  description: string;
  icon: string;
  features: string[];
}

export interface Project {
  link: string;
  buttonText: string;
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  avatar: string;
}

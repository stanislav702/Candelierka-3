export interface Product {
  id: string;
  title: string;
  description: string;
  details: string; // e.g., duration, volume
  price: number;
  image: string;
  shafaLink: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface Review {
  id: number;
  author: string;
  text: string;
}

export interface BlogPost {
  id: number;
  title: string;
  summary: string;
  date: string;
  content: string; // Full text for the article page
}

export interface NavItem {
  label: string;
  href: string;
}
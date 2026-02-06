
export interface NewsItem {
  id: number;
  title: string;
  excerpt: string;
  date: string;
  category: string;
  imageUrl: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

export interface StatItem {
  label: string;
  value: string;
  icon: string;
  color: string;
}

export interface FeatureItem {
  title: string;
  desc: string;
  icon: string;
  color: string;
}

export interface SiteData {
  hero: {
    badge: string;
    title: string;
    subtitle: string;
    description: string;
  };
  stats: StatItem[];
  features: FeatureItem[];
}

export interface Article {
  id: string;
  title: string;
  category: string;
  date: string;
  description: string;
  content: string;
  views: number;
  readTime: string;
  url?: string;
  emoji?: string;
  coverColor?: string;
}

export interface Video {
  id: string;
  title: string;
  category: string;
  duration: string;
  views: string;
  likes: number;
  bilibiliUrl: string;
  coverImage?: string;
}

export interface TimelineItem {
  id: string;
  date: string;
  type: 'main' | 'side';
  title: string;
  subtitle: string;
  isCompleted: boolean;
  color: string; // Tailwind color e.g., 'primary-red', 'primary-blue'
}

export interface DigitalFriend {
  name: string;
  url: string;
  color: string;
  emoji: string;
}

export interface Product {
  id: string;
  title: string;
  description: string;
  releaseDate: string;
  image?: string;
  tags: string[];
}

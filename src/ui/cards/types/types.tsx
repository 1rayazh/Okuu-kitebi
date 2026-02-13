export interface CardProps {
  variant: 'book' | 'news' | 'platform';
  image: string;
  title: string;
  description?: string;
  badge?: string; 
  date?: string
  year?: string;
  className?: string;
}
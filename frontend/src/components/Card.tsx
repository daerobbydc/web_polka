import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  border?: boolean;
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  background?: 'white' | 'gray' | 'blue' | 'gradient';
  style?: React.CSSProperties;
}

export default function Card({
  children,
  className = '',
  hover = false,
  padding = 'md',
  shadow = 'md',
  border = false,
  rounded = 'lg',
  background = 'white',
  style
}: CardProps) {
  const paddingClasses = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8'
  };

  const shadowClasses = {
    none: '',
    sm: 'shadow-sm',
    md: 'shadow-md',
    lg: 'shadow-lg',
    xl: 'shadow-xl'
  };

  const roundedClasses = {
    none: '',
    sm: 'rounded-sm',
    md: 'rounded-md',
    lg: 'rounded-lg',
    xl: 'rounded-xl',
    '2xl': 'rounded-2xl'
  };

  const backgroundClasses = {
    white: 'bg-white',
    gray: 'bg-gray-50',
    blue: 'bg-blue-50',
    gradient: 'bg-gradient-to-br from-white to-gray-50'
  };

  const baseClasses = 'transition-all duration-300';
  const hoverClasses = hover ? 'hover-lift hover:shadow-2xl' : '';
  const borderClasses = border ? 'border border-gray-200' : '';

  const cardClasses = `${baseClasses} ${backgroundClasses[background]} ${paddingClasses[padding]} ${shadowClasses[shadow]} ${roundedClasses[rounded]} ${borderClasses} ${hoverClasses} ${className}`;

  return (
    <div className={cardClasses} style={style}>
      {children}
    </div>
  );
}

// Specialized card components
interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  href?: string;
  className?: string;
  delay?: string;
}

export function ServiceCard({ icon, title, description, href, className = '', delay = '0s' }: ServiceCardProps) {
  return (
    <Card
      hover
      padding="lg"
      shadow="lg"
      rounded="2xl"
      background="gradient"
      className={`group relative overflow-hidden ${className}`}
      style={{ animationDelay: delay }}
    >
      {/* Background Pattern */}
      <div className="absolute top-0 right-0 w-20 h-20 opacity-10">
        <div className="w-full h-full bg-gradient-to-br from-gray-400 to-gray-600 rounded-full transform rotate-12"></div>
      </div>

      {/* Icon */}
      <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-blue-500 to-blue-600 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
        <span className="text-3xl">{icon}</span>
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300">
        {title}
      </h3>
      <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
        {description}
      </p>

      {/* Hover Arrow */}
      <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </div>

      {/* Shine Effect */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 group-hover:animate-shine"></div>
    </Card>
  );
}

interface NewsCardProps {
  title: string;
  excerpt: string;
  date: string;
  category: string;
  image?: string;
  href?: string;
  className?: string;
  delay?: string;
}

export function NewsCard({ title, excerpt, date, category, image, href, className = '', delay = '0s' }: NewsCardProps) {
  return (
    <Card
      hover
      padding="none"
      shadow="lg"
      rounded="2xl"
      background="white"
      className={`group overflow-hidden border border-gray-100 ${className}`}
      style={{ animationDelay: delay }}
    >
      {/* Image/Icon Placeholder */}
      <div className="h-48 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center relative overflow-hidden">
        <div className="text-6xl group-hover:scale-110 transition-transform duration-500">
          {image || '📰'}
        </div>
        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold text-blue-600 rounded-full">
            {category}
          </span>
        </div>
        {/* Shine effect on hover */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform -skew-x-12 group-hover:animate-shine"></div>
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center text-sm text-gray-500 mb-3">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {date}
        </div>

        <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors duration-300 line-clamp-2">
          {title}
        </h3>

        <p className="text-gray-600 mb-4 line-clamp-3">
          {excerpt}
        </p>

        <a
          href={href || '#'}
          className="inline-flex items-center text-blue-600 font-semibold hover:text-blue-700 transition-colors duration-300 group-hover:translate-x-1 transform"
        >
          <span>Baca selengkapnya</span>
          <svg className="w-4 h-4 ml-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </a>
      </div>

      {/* Hover border effect */}
      <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-blue-300 transition-colors duration-300 pointer-events-none"></div>
    </Card>
  );
}

interface StatsCardProps {
  number: string;
  label: string;
  className?: string;
  delay?: string;
}

export function StatsCard({ number, label, className = '', delay = '0s' }: StatsCardProps) {
  return (
    <Card
      background="white"
      padding="md"
      shadow="sm"
      rounded="lg"
      className={`text-center group ${className}`}
      style={{ animationDelay: delay }}
    >
      <div className="text-2xl md:text-3xl font-bold mb-2 group-hover:scale-110 transition-transform duration-300 text-transparent bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text">
        {number}
      </div>
      <div className="text-sm md:text-base text-gray-600">
        {label}
      </div>
    </Card>
  );
}
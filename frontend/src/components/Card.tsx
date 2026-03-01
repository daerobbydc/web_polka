import { ReactNode } from 'react';
import ThreeDCard from './ThreeDCard';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '3d';
  border?: boolean;
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  background?: 'white' | 'navy' | 'navy-dark' | 'gradient' | 'glass';
  style?: React.CSSProperties;
  use3D?: boolean;
}

export default function Card({
  children,
  className = '',
  hover = false,
  padding = 'md',
  shadow = 'md',
  border = false,
  rounded = '2xl',
  background = 'white',
  style,
  use3D = false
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
    xl: 'shadow-xl',
    '3d': 'shadow-navy-lg'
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
    navy: 'bg-navy-50',
    'navy-dark': 'bg-navy-900 text-white',
    gradient: 'bg-gradient-to-br from-white to-navy-50',
    glass: 'glass-navy'
  };

  const baseClasses = 'transition-all duration-400 overflow-hidden';
  const hoverClasses = hover ? 'hover-lift hover:shadow-navy-lg' : '';
  const borderClasses = border ? 'border border-navy-100' : '';

  const cardClasses = `${baseClasses} ${backgroundClasses[background]} ${paddingClasses[padding]} ${shadowClasses[shadow]} ${roundedClasses[rounded]} ${borderClasses} ${hoverClasses} ${className}`;

  const CardContent = (
    <div className={cardClasses} style={style}>
      {children}
    </div>
  );

  if (use3D) {
    return (
      <ThreeDCard className="h-full">
        {CardContent}
      </ThreeDCard>
    );
  }

  return CardContent;
}

// Service Card Component
interface ServiceCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  className?: string;
  delay?: string;
  href?: string;
  color?: string;
}

export function ServiceCard({ icon, title, description, className = '', delay = '0s', href = '#', color = 'from-navy-600 to-navy-800' }: ServiceCardProps) {
  return (
    <a
      href={href}
      className={`group block bg-gradient-to-br from-white to-navy-50 p-8 rounded-2xl hover-lift shadow-md hover:shadow-navy-lg transition-all duration-500 border border-navy-100/50 overflow-hidden relative ${className}`}
      style={{ animationDelay: delay }}
    >
      {/* Background Pattern */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-navy-100/50 to-transparent rounded-full transform translate-x-16 -translate-y-16 group-hover:scale-150 transition-transform duration-700" />
      
      {/* Icon Container */}
      <div className={`relative inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r ${color} rounded-2xl mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg`}>
        <span className="text-3xl relative z-10">{icon}</span>
        <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-20 transition-opacity duration-300 rounded-2xl" />
      </div>

      {/* Content */}
      <h3 className="text-xl font-bold text-navy-900 mb-3 group-hover:text-navy-700 transition-colors duration-300 relative">
        {title}
        <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-navy-600 to-navy-800 group-hover:w-full transition-all duration-300" />
      </h3>
      <p className="text-navy-600 group-hover:text-navy-700 transition-colors duration-300 relative z-10">
        {description}
      </p>

      {/* Hover Arrow */}
      <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transform translate-x-2 group-hover:translate-x-0 transition-all duration-300">
        <div className="w-10 h-10 bg-gradient-to-r from-navy-600 to-navy-700 rounded-xl flex items-center justify-center">
          <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>

      {/* Shine Effect */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
    </a>
  );
}

// News Card Component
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

export function NewsCard({ title, excerpt, date, category, image, href = '#', className = '', delay = '0s' }: NewsCardProps) {
  return (
    <article
      className={`group bg-white rounded-2xl shadow-md hover:shadow-navy-lg transition-all duration-500 hover-lift border border-navy-100/50 overflow-hidden ${className}`}
      style={{ animationDelay: delay }}
    >
      {/* Image Container */}
      <div className="h-52 bg-gradient-to-br from-navy-100 to-navy-200 flex items-center justify-center relative overflow-hidden">
        {image ? (
          <img
            src={image}
            alt={title}
            className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
        ) : (
          <span className="text-6xl group-hover:scale-110 transition-transform duration-500">📰</span>
        )}
        
        {/* Category Badge */}
        <div className="absolute top-4 right-4">
          <span className="px-3 py-1 bg-white/95 backdrop-blur-sm text-xs font-bold text-navy-800 rounded-full shadow-md">
            {category}
          </span>
        </div>

        {/* Overlay on Hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Shine Effect */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center text-sm text-navy-500 mb-3">
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
          </svg>
          {date}
        </div>

        <h3 className="text-xl font-bold text-navy-900 mb-3 group-hover:text-navy-700 transition-colors duration-300 line-clamp-2">
          {title}
        </h3>

        <p className="text-navy-600 mb-4 line-clamp-3">
          {excerpt}
        </p>

        <a
          href={href}
          className="inline-flex items-center text-navy-700 font-semibold hover:text-navy-900 transition-colors duration-300 group/link"
        >
          <span>Baca selengkapnya</span>
          <svg className="w-4 h-4 ml-2 transform group-hover/link:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </a>
      </div>

      {/* Hover Border Effect */}
      <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-navy-300 transition-colors duration-300 pointer-events-none" />
    </article>
  );
}

// Stats Card Component
interface StatsCardProps {
  number: string;
  label: string;
  className?: string;
  delay?: string;
  icon?: ReactNode;
}

export function StatsCard({ number, label, className = '', delay = '0s', icon }: StatsCardProps) {
  return (
    <div
      className={`group bg-white/10 backdrop-blur-sm p-6 rounded-2xl border border-white/20 hover:bg-white/20 transition-all duration-300 hover-lift ${className}`}
      style={{ animationDelay: delay }}
    >
      {icon && (
        <div className="w-12 h-12 bg-gradient-to-br from-navy-400/30 to-navy-600/30 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
          <span className="text-2xl">{icon}</span>
        </div>
      )}
      <div className="text-3xl md:text-4xl font-bold mb-2 group-hover:scale-105 transition-transform duration-300 text-transparent bg-gradient-to-r from-white to-navy-200 bg-clip-text">
        {number}
      </div>
      <div className="text-sm md:text-base text-navy-200">
        {label}
      </div>
    </div>
  );
}

// Feature Card Component
interface FeatureCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  className?: string;
  delay?: string;
}

export function FeatureCard({ icon, title, description, className = '', delay = '0s' }: FeatureCardProps) {
  return (
    <ThreeDCard className="h-full">
      <div className={`bg-gradient-to-br from-white to-navy-50 p-6 rounded-2xl border border-navy-100/50 h-full ${className}`} style={{ animationDelay: delay }}>
        <div className="w-14 h-14 bg-gradient-to-r from-navy-600 to-navy-800 rounded-xl flex items-center justify-center mb-5 shadow-navy">
          <span className="text-2xl">{icon}</span>
        </div>
        <h3 className="text-lg font-bold text-navy-900 mb-2">{title}</h3>
        <p className="text-navy-600 text-sm">{description}</p>
      </div>
    </ThreeDCard>
  );
}

// Testimonial Card Component
interface TestimonialCardProps {
  name: string;
  role: string;
  content: string;
  avatar?: string;
  rating?: number;
  className?: string;
}

export function TestimonialCard({ name, role, content, avatar, rating = 5, className = '' }: TestimonialCardProps) {
  return (
    <div className={`bg-white p-6 rounded-2xl shadow-md border border-navy-100/50 hover:shadow-navy-lg transition-all duration-300 ${className}`}>
      {/* Stars */}
      <div className="flex gap-1 mb-4">
        {Array.from({ length: 5 }).map((_, i) => (
          <svg
            key={i}
            className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
          </svg>
        ))}
      </div>

      {/* Content */}
      <p className="text-navy-700 mb-6 italic">&ldquo;{content}&rdquo;</p>

      {/* Author */}
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 bg-gradient-to-br from-navy-400 to-navy-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
          {avatar || name.charAt(0)}
        </div>
        <div>
          <p className="font-bold text-navy-900">{name}</p>
          <p className="text-sm text-navy-500">{role}</p>
        </div>
      </div>
    </div>
  );
}

// Pricing Card Component
interface PricingCardProps {
  title: string;
  price: string;
  period?: string;
  features: string[];
  highlighted?: boolean;
  ctaText?: string;
  href?: string;
  className?: string;
}

export function PricingCard({
  title,
  price,
  period = '/bulan',
  features,
  highlighted = false,
  ctaText = 'Pilih Paket',
  href = '#',
  className = ''
}: PricingCardProps) {
  return (
    <div className={`relative p-8 rounded-2xl transition-all duration-300 hover-lift ${
      highlighted 
        ? 'bg-gradient-to-br from-navy-900 to-navy-800 text-white shadow-navy-glow scale-105 z-10' 
        : 'bg-white border border-navy-100 shadow-md'
    } ${className}`}>
      {/* Popular Badge */}
      {highlighted && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-gradient-to-r from-yellow-400 to-yellow-500 text-navy-900 text-sm font-bold rounded-full">
          Paling Populer
        </div>
      )}

      <h3 className={`text-xl font-bold mb-2 ${highlighted ? 'text-white' : 'text-navy-900'}`}>
        {title}
      </h3>
      
      <div className="flex items-baseline gap-1 mb-6">
        <span className={`text-4xl font-bold ${highlighted ? 'text-white' : 'text-navy-900'}`}>
          {price}
        </span>
        <span className={highlighted ? 'text-navy-200' : 'text-navy-500'}>
          {period}
        </span>
      </div>

      <ul className="space-y-3 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-3">
            <div className={`w-5 h-5 rounded-full flex items-center justify-center ${highlighted ? 'bg-navy-700' : 'bg-navy-100'}`}>
              <svg className={`w-3 h-3 ${highlighted ? 'text-navy-300' : 'text-navy-600'}`} fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </div>
            <span className={highlighted ? 'text-navy-100' : 'text-navy-600'}>{feature}</span>
          </li>
        ))}
      </ul>

      <a
        href={href}
        className={`block w-full text-center py-3 rounded-xl font-semibold transition-all duration-300 ${
          highlighted
            ? 'bg-white text-navy-900 hover:bg-navy-50'
            : 'bg-gradient-to-r from-navy-800 to-navy-900 text-white hover:shadow-navy'
        }`}
      >
        {ctaText}
      </a>
    </div>
  );
}

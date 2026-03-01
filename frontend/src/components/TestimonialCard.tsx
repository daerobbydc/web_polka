import { useState } from 'react';
import Image from 'next/image';
import Card from './Card';

interface TestimonialCardProps {
  name: string;
  program: string;
  graduationYear: number;
  message: string;
  photo?: string;
  className?: string;
  delay?: string;
}

export default function TestimonialCard({
  name,
  program,
  graduationYear,
  message,
  photo,
  className = '',
  delay = '0s'
}: TestimonialCardProps) {
  const [imageError, setImageError] = useState(false);

  return (
    <Card
      hover
      padding="lg"
      shadow="lg"
      rounded="2xl"
      background="white"
      className={`group relative overflow-hidden border border-gray-100 ${className}`}
      style={{ animationDelay: delay }}
    >
      {/* Quote Icon */}
      <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity duration-300">
        <svg className="w-12 h-12 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
          <path d="M14,17H17L19,13V7H13V13H16M6,17H9L11,13V7H5V13H8L6,17Z" />
        </svg>
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Photo and Name */}
        <div className="flex items-center mb-6">
          <div className="flex-shrink-0 mr-4">
            {photo && !imageError ? (
              <Image
                src={photo}
                alt={name}
                width={64}
                height={64}
                className="rounded-full object-cover border-4 border-gray-100 group-hover:border-blue-200 transition-colors duration-300"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center border-4 border-gray-100 group-hover:border-blue-200 transition-colors duration-300">
                <svg className="w-8 h-8 text-gray-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
              </div>
            )}
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
              {name}
            </h3>
            <p className="text-sm text-gray-600">
              {program} - Lulusan {graduationYear}
            </p>
          </div>
        </div>

        {/* Message */}
        <blockquote className="text-gray-700 leading-relaxed mb-4 italic">
          &ldquo;{message}&rdquo;
        </blockquote>

        {/* Star Rating */}
        <div className="flex items-center">
          {[...Array(5)].map((_, i) => (
            <svg
              key={i}
              className="w-5 h-5 text-yellow-400 fill-current"
              viewBox="0 0 24 24"
            >
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          ))}
        </div>
      </div>

      {/* Hover border effect */}
      <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-blue-300 transition-colors duration-300 pointer-events-none"></div>

      {/* Shine effect */}
      <div className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-transparent via-white/10 to-transparent transform -skew-x-12 group-hover:animate-shine"></div>
    </Card>
  );
}
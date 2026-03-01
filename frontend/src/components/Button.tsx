import { ReactNode, useState } from 'react';
import { MagneticButton } from './ParallaxSection';

interface ButtonProps {
  children: ReactNode;
  variant?: 'navy' | 'navy-outline' | 'navy-ghost' | 'gold' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  href?: string;
  useMagnetic?: boolean;
  use3D?: boolean;
}

export default function Button({
  children,
  variant = 'navy',
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  iconPosition = 'left',
  className = '',
  onClick,
  type = 'button',
  href,
  useMagnetic = false,
  use3D = false
}: ButtonProps) {
  const [isPressed, setIsPressed] = useState(false);

  const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden';

  const variantClasses = {
    navy: 'bg-gradient-to-r from-navy-900 via-navy-800 to-navy-900 text-white hover:shadow-navy-lg focus:ring-navy-500 shine-effect',
    'navy-outline': 'border-2 border-navy-700 text-navy-700 hover:bg-navy-50 hover:border-navy-800 hover:text-navy-800 focus:ring-navy-500 bg-white',
    'navy-ghost': 'text-navy-700 hover:text-navy-900 hover:bg-navy-50 focus:ring-navy-500',
    gold: 'bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-400 text-navy-900 hover:shadow-gold focus:ring-yellow-400 shine-effect',
    outline: 'border-2 border-navy-200 text-navy-700 hover:border-navy-500 hover:text-navy-800 focus:ring-navy-500 bg-white hover:bg-navy-50',
    ghost: 'text-navy-700 hover:text-navy-900 hover:bg-navy-50 focus:ring-navy-500'
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg'
  };

  const buttonClasses = `${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${className}`;

  const content = (
    <>
      {loading && (
        <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
      )}
      {icon && iconPosition === 'left' && !loading && (
        <span className="mr-2">{icon}</span>
      )}
      <span className="relative z-10">{children}</span>
      {icon && iconPosition === 'right' && (
        <span className="ml-2">{icon}</span>
      )}
    </>
  );

  const style3D = use3D ? {
    transform: isPressed 
      ? 'translateY(2px) translateZ(-5px) scale(0.98)' 
      : 'translateY(0) translateZ(0) scale(1)',
    boxShadow: isPressed 
      ? '0 2px 10px rgba(30, 58, 95, 0.2)' 
      : '0 10px 30px rgba(30, 58, 95, 0.2), 0 4px 6px rgba(30, 58, 95, 0.1)',
    transformStyle: 'preserve-3d' as const
  } : {};

  const ButtonContent = href ? (
    <a
      href={href}
      className={buttonClasses}
      onClick={onClick}
      style={style3D}
    >
      {content}
      {/* 3D highlight effect */}
      {use3D && (
        <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
      )}
    </a>
  ) : (
    <button
      type={type}
      className={buttonClasses}
      disabled={disabled || loading}
      onClick={onClick}
      onMouseDown={() => use3D && setIsPressed(true)}
      onMouseUp={() => use3D && setIsPressed(false)}
      onMouseLeave={() => use3D && setIsPressed(false)}
      style={style3D}
    >
      {content}
      {/* 3D highlight effect */}
      {use3D && (
        <div className="absolute inset-0 rounded-xl bg-gradient-to-b from-white/20 to-transparent pointer-events-none" />
      )}
    </button>
  );

  if (useMagnetic) {
    return (
      <MagneticButton className={className}>
        {ButtonContent}
      </MagneticButton>
    );
  }

  return ButtonContent;
}

// Specialized button components
export function NavyButton(props: Omit<ButtonProps, 'variant'>) {
  return <Button {...props} variant="navy" />;
}

export function NavyOutlineButton(props: Omit<ButtonProps, 'variant'>) {
  return <Button {...props} variant="navy-outline" />;
}

export function GoldButton(props: Omit<ButtonProps, 'variant'>) {
  return <Button {...props} variant="gold" />;
}

export function OutlineButton(props: Omit<ButtonProps, 'variant'>) {
  return <Button {...props} variant="outline" />;
}

export function GhostButton(props: Omit<ButtonProps, 'variant'>) {
  return <Button {...props} variant="ghost" />;
}

// Icon Button
interface IconButtonProps {
  icon: ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'navy' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  ariaLabel: string;
}

export function IconButton({
  icon,
  onClick,
  className = '',
  variant = 'navy',
  size = 'md',
  ariaLabel
}: IconButtonProps) {
  const sizeClasses = {
    sm: 'w-9 h-9',
    md: 'w-11 h-11',
    lg: 'w-14 h-14'
  };

  const variantClasses = {
    navy: 'bg-gradient-to-r from-navy-900 to-navy-700 text-white hover:shadow-navy',
    outline: 'border-2 border-navy-200 text-navy-700 hover:border-navy-500 hover:bg-navy-50',
    ghost: 'text-navy-700 hover:text-navy-900 hover:bg-navy-50'
  };

  return (
    <button
      onClick={onClick}
      className={`${sizeClasses[size]} ${variantClasses[variant]} rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 ${className}`}
      aria-label={ariaLabel}
    >
      {icon}
    </button>
  );
}

// Floating Action Button
interface FABProps {
  icon: ReactNode;
  onClick: () => void;
  className?: string;
  position?: 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
}

export function FAB({ icon, onClick, className = '', position = 'bottom-right' }: FABProps) {
  const positionClasses = {
    'bottom-right': 'bottom-6 right-6',
    'bottom-left': 'bottom-6 left-6',
    'top-right': 'top-6 right-6',
    'top-left': 'top-6 left-6'
  };

  return (
    <button
      onClick={onClick}
      className={`fixed ${positionClasses[position]} w-14 h-14 bg-gradient-to-r from-navy-900 to-navy-700 text-white rounded-full shadow-navy-lg hover:shadow-navy-glow transform hover:scale-110 hover:-translate-y-1 transition-all duration-300 focus:outline-none focus:ring-4 focus:ring-navy-300 z-50 ${className}`}
    >
      <div className="flex items-center justify-center">
        {icon}
      </div>
    </button>
  );
}

// Button Group
interface ButtonGroupProps {
  children: ReactNode;
  className?: string;
  vertical?: boolean;
}

export function ButtonGroup({ children, className = '', vertical = false }: ButtonGroupProps) {
  return (
    <div className={`inline-flex ${vertical ? 'flex-col' : 'flex-row'} ${vertical ? 'space-y-2' : 'space-x-2'} ${className}`}>
      {children}
    </div>
  );
}

// Split Button
interface SplitButtonProps {
  children: ReactNode;
  onClick?: () => void;
  dropdownItems: { label: string; onClick: () => void; icon?: ReactNode }[];
  className?: string;
}

export function SplitButton({ children, onClick, dropdownItems, className = '' }: SplitButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className={`relative inline-flex ${className}`}>
      <button
        onClick={onClick}
        className="px-6 py-3 bg-gradient-to-r from-navy-900 to-navy-800 text-white font-semibold rounded-l-xl hover:from-navy-800 hover:to-navy-700 transition-all duration-300"
      >
        {children}
      </button>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-3 py-3 bg-navy-800 text-white rounded-r-xl border-l border-navy-700 hover:bg-navy-700 transition-all duration-300"
      >
        <svg className={`w-4 h-4 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-48 bg-white rounded-xl shadow-navy-lg border border-navy-100 py-2 z-50">
          {dropdownItems.map((item, index) => (
            <button
              key={index}
              onClick={() => {
                item.onClick();
                setIsOpen(false);
              }}
              className="w-full px-4 py-2 text-left text-navy-700 hover:bg-navy-50 flex items-center gap-2 transition-colors duration-200"
            >
              {item.icon && <span>{item.icon}</span>}
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

// Animated Button with Ripple Effect
interface RippleButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
}

export function RippleButton({ children, onClick, className = '' }: RippleButtonProps) {
  const [ripples, setRipples] = useState<Array<{ x: number; y: number; id: number }>>([]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const id = Date.now();

    setRipples((prev) => [...prev, { x, y, id }]);
    
    setTimeout(() => {
      setRipples((prev) => prev.filter((ripple) => ripple.id !== id));
    }, 600);

    onClick?.();
  };

  return (
    <button
      onClick={handleClick}
      className={`relative overflow-hidden bg-gradient-to-r from-navy-900 to-navy-700 text-white px-8 py-3 rounded-xl font-semibold hover:shadow-navy-lg transition-all duration-300 ${className}`}
    >
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="absolute rounded-full bg-white/30 animate-ping"
          style={{
            left: ripple.x,
            top: ripple.y,
            width: 10,
            height: 10,
            marginLeft: -5,
            marginTop: -5,
            animationDuration: '0.6s'
          }}
        />
      ))}
      <span className="relative z-10">{children}</span>
    </button>
  );
}

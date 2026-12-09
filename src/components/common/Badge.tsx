import React from 'react';

type BadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'saffron' | 'olive' | 'neutral' | 'purple';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  size?: 'sm' | 'md';
  dot?: boolean;
}

const variantStyles: Record<BadgeVariant, { bg: string; color: string }> = {
  success:  { bg: '#d4edda', color: '#1a6335' },
  warning:  { bg: '#fff3cd', color: '#7d5a00' },
  danger:   { bg: '#fee2e2', color: '#991b1b' },
  info:     { bg: '#dbeafe', color: '#1e40af' },
  saffron:  { bg: '#FFF4DC', color: '#C98219' },
  olive:    { bg: '#e9f0da', color: '#4a5a30' },
  neutral:  { bg: '#EFECE6', color: '#5A5048' },
  purple:   { bg: '#f3e8ff', color: '#6b21a8' },
};

const Badge: React.FC<BadgeProps> = ({ children, variant = 'neutral', size = 'md', dot = false }) => {
  const s = variantStyles[variant];
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: 5,
      padding: size === 'sm' ? '2px 8px' : '3px 10px',
      borderRadius: 20,
      fontSize: size === 'sm' ? 10.5 : 11.5,
      fontWeight: 600,
      fontFamily: "'Poppins', sans-serif",
      background: s.bg, color: s.color,
      whiteSpace: 'nowrap', lineHeight: 1.5,
    }}>
      {dot && <span style={{ width: 5, height: 5, borderRadius: '50%', background: s.color, flexShrink: 0 }} />}
      {children}
    </span>
  );
};

export default Badge;

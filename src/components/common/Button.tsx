import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
}

const styles: Record<string, React.CSSProperties> = {
  primary:   { background: '#E5A02B', color: '#FFFAF0', border: '1px solid #E5A02B' },
  secondary: { background: '#F8F6F1', color: '#302A24', border: '1px solid #E2DDD4' },
  danger:    { background: '#fee2e2', color: '#991b1b', border: '1px solid #fca5a5' },
  ghost:     { background: 'transparent', color: '#302A24', border: '1px solid transparent' },
  outline:   { background: 'transparent', color: '#E5A02B', border: '1px solid #E5A02B' },
};
const hoverStyles: Record<string, React.CSSProperties> = {
  primary:   { background: '#C98219', border: '1px solid #C98219' },
  secondary: { background: '#EFECE6', border: '1px solid #E2DDD4' },
  danger:    { background: '#fecaca', border: '1px solid #f87171' },
  ghost:     { background: '#F8F6F1' },
  outline:   { background: '#FFF4DC' },
};
const sizes: Record<string, React.CSSProperties> = {
  sm: { padding: '5px 12px', fontSize: 12, gap: 5 },
  md: { padding: '8px 16px', fontSize: 13.5, gap: 7 },
  lg: { padding: '11px 22px', fontSize: 15, gap: 8 },
};

const Button: React.FC<ButtonProps> = ({
  children, variant = 'primary', size = 'md',
  loading = false, icon, iconPosition = 'left',
  style, disabled, ...props
}) => {
  const [hovered, setHovered] = React.useState(false);

  const baseStyle: React.CSSProperties = {
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontWeight: 600,
    cursor: disabled || loading ? 'not-allowed' : 'pointer',
    transition: 'all 0.15s ease',
    opacity: disabled || loading ? 0.6 : 1,
    whiteSpace: 'nowrap', outline: 'none',
    ...sizes[size],
    ...styles[variant],
    ...(hovered && !disabled && !loading ? hoverStyles[variant] : {}),
    ...style,
  };

  return (
    <button style={baseStyle} disabled={disabled || loading}
      onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)} {...props}>
      {loading && (
        <svg style={{ animation: 'spin 0.8s linear infinite', marginRight: 6 }} width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
          <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
        </svg>
      )}
      {!loading && icon && iconPosition === 'left' && icon}
      {children}
      {!loading && icon && iconPosition === 'right' && icon}
    </button>
  );
};

export default Button;

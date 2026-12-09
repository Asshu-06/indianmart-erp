import React from 'react';

interface LogoProps {
  collapsed?: boolean;
  size?: 'sm' | 'md' | 'lg';
  darkMode?: boolean; // true when rendered on dark sidebar
}

const Logo: React.FC<LogoProps> = ({ collapsed = false, size = 'md', darkMode = false }) => {
  const iconSize = size === 'sm' ? 28 : size === 'lg' ? 44 : 36;
  const fontSize = size === 'lg' ? 22 : size === 'sm' ? 16 : 19;

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{
        width: iconSize, height: iconSize, minWidth: iconSize,
        background: 'linear-gradient(135deg, #E5A02B 0%, #C98219 100%)',
        borderRadius: 10,
        boxShadow: '0 2px 8px rgb(229 160 43 / 0.45)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        flexShrink: 0,
      }}>
        <svg width={iconSize * 0.6} height={iconSize * 0.6} viewBox="0 0 24 24"
          fill="none" stroke="#FFFAF0" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
          <line x1="3" y1="6" x2="21" y2="6" />
          <path d="M16 10a4 4 0 01-8 0" />
        </svg>
      </div>

      {!collapsed && (
        <div style={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
          <span style={{
            fontFamily: "'Playfair Display', serif",
            fontWeight: 800,
            fontSize,
            color: darkMode ? '#F5F0E8' : '#302A24',
            letterSpacing: '-0.02em',
            lineHeight: 1.1,
          }}>
            Indian<span style={{ color: '#E5A02B' }}>Mart</span>
          </span>
          {size !== 'sm' && (
            <span style={{
              fontFamily: "'Poppins', sans-serif",
              fontSize: 9,
              fontWeight: 500,
              color: darkMode ? '#5A7A7D' : '#78845A',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginTop: 2,
            }}>
              Smart Retail. Smarter Business.
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default Logo;

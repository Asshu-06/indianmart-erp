import React from 'react';

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  actions?: React.ReactNode;
  breadcrumb?: string;
}

const PageHeader: React.FC<PageHeaderProps> = ({ title, subtitle, actions, breadcrumb }) => (
  <div style={{ marginBottom: 28, display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
    <div>
      {breadcrumb && (
        <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11.5, color: '#7A7069', marginBottom: 4, fontWeight: 500, letterSpacing: '0.03em' }}>{breadcrumb}</p>
      )}
      <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: 26, fontWeight: 700, color: '#302A24', margin: 0, lineHeight: 1.2 }}>{title}</h1>
      {subtitle && <p style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13.5, color: '#7A7069', margin: '5px 0 0', fontWeight: 400 }}>{subtitle}</p>}
    </div>
    {actions && <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>{actions}</div>}
  </div>
);

export default PageHeader;

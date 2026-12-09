import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string;
  change?: string;
  changeType?: 'positive' | 'negative' | 'neutral';
  icon: React.ReactNode;
  iconBg?: string;
  iconColor?: string;
  subtitle?: string;
  onClick?: () => void;
}

const KPICard: React.FC<KPICardProps> = ({
  title, value, change, changeType = 'neutral',
  icon, iconBg = '#FFF4DC', iconColor = '#E5A02B',
  subtitle, onClick,
}) => {
  const changeColors = { positive: '#16a34a', negative: '#dc2626', neutral: '#78845A' };
  const changeBg    = { positive: '#dcfce7', negative: '#fee2e2', neutral: '#e9f0da' };
  const ChangeIcon = changeType === 'positive' ? TrendingUp : changeType === 'negative' ? TrendingDown : Minus;

  return (
    <div
      onClick={onClick}
      style={{
        background: '#FFFFFF',
        border: '1px solid #E2DDD4',
        borderRadius: 12,
        padding: '18px 20px',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'box-shadow 0.2s, transform 0.2s',
        boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
      }}
      onMouseEnter={e => {
        if (onClick) {
          (e.currentTarget as HTMLDivElement).style.boxShadow = '0 6px 20px rgba(0,0,0,0.09)';
          (e.currentTarget as HTMLDivElement).style.transform = 'translateY(-2px)';
        }
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = '0 1px 2px rgba(0,0,0,0.05)';
        (e.currentTarget as HTMLDivElement).style.transform = 'translateY(0)';
      }}
    >
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 14 }}>
        <div style={{ width: 42, height: 42, borderRadius: 10, background: iconBg, color: iconColor, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          {icon}
        </div>
        {change && (
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '3px 8px', borderRadius: 20, background: changeBg[changeType], color: changeColors[changeType], fontSize: 11.5, fontWeight: 600, fontFamily: "'Poppins', sans-serif" }}>
            <ChangeIcon size={12} />{change}
          </div>
        )}
      </div>
      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 24, fontWeight: 700, color: '#302A24', lineHeight: 1.1, marginBottom: 4 }}>{value}</div>
      <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#7A7069', fontWeight: 400 }}>{title}</div>
      {subtitle && <div style={{ fontFamily: "'Poppins', sans-serif", fontSize: 11, color: '#9d8f7e', marginTop: 4 }}>{subtitle}</div>}
    </div>
  );
};

export default KPICard;

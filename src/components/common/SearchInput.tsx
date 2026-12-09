import React from 'react';
import { Search, X } from 'lucide-react';

interface SearchInputProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  width?: number | string;
}

const SearchInput: React.FC<SearchInputProps> = ({ value, onChange, placeholder = 'Search…', width = 280 }) => (
  <div style={{ position: 'relative', width }}>
    <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: '#9d8f7e', pointerEvents: 'none' }} />
    <input value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder}
      style={{ width: '100%', padding: '7px 30px 7px 30px', border: '1px solid #E2DDD4', borderRadius: 8, fontFamily: "'Poppins', sans-serif", fontSize: 13, color: '#302A24', background: '#F8F6F1', outline: 'none', transition: 'border-color 0.12s, box-shadow 0.12s', boxSizing: 'border-box' }}
      onFocus={e => { e.currentTarget.style.borderColor = '#E5A02B'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(229,160,43,0.12)'; }}
      onBlur={e => { e.currentTarget.style.borderColor = '#E2DDD4'; e.currentTarget.style.boxShadow = 'none'; }}
    />
    {value && (
      <button onClick={() => onChange('')} style={{ position: 'absolute', right: 8, top: '50%', transform: 'translateY(-50%)', background: 'none', border: 'none', cursor: 'pointer', color: '#9d8f7e', display: 'flex' }}>
        <X size={12} />
      </button>
    )}
  </div>
);

export default SearchInput;

import React from 'react';
import { Filter, Check } from 'lucide-react';

const CATEGORIES = ['All', 'Chocolate', 'Fruit', 'Caramel', 'Red Velvet', 'Wedding', 'Vegan'];

export default function CategoryFilter({
  selectedCategory,
  onSelectCategory,
  egglessOnly,
  onToggleEggless
}) {
  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      flexWrap: 'wrap',
      gap: '16px',
      marginBottom: '32px',
      padding: '16px 24px',
      background: 'rgba(255, 255, 255, 0.03)',
      border: '1px solid var(--color-border)',
      borderRadius: 'var(--radius-md)'
    }}>
      {/* Category Pills */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
        <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', display: 'flex', alignItems: 'center', gap: '6px', marginRight: '8px' }}>
          <Filter size={14} /> Category:
        </span>
        {CATEGORIES.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              style={{
                padding: '8px 18px',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.85rem',
                fontWeight: 600,
                cursor: 'pointer',
                transition: 'all 0.2s',
                border: isActive ? '1px solid var(--color-gold)' : '1px solid rgba(255, 255, 255, 0.1)',
                background: isActive ? 'linear-gradient(135deg, var(--color-gold) 0%, var(--color-gold-dark) 100%)' : 'rgba(255, 255, 255, 0.05)',
                color: isActive ? '#000' : 'var(--color-text-main)',
                boxShadow: isActive ? '0 4px 12px rgba(212, 175, 55, 0.3)' : 'none'
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Eggless Filter Toggle */}
      <div 
        onClick={onToggleEggless}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
          cursor: 'pointer',
          padding: '8px 16px',
          borderRadius: 'var(--radius-full)',
          background: egglessOnly ? 'rgba(46, 204, 113, 0.15)' : 'rgba(255, 255, 255, 0.05)',
          border: egglessOnly ? '1px solid #2ecc71' : '1px solid rgba(255, 255, 255, 0.1)',
          userSelect: 'none',
          transition: 'all 0.2s'
        }}
      >
        <div style={{
          width: '18px',
          height: '18px',
          borderRadius: '4px',
          border: egglessOnly ? 'none' : '1px solid var(--color-text-muted)',
          background: egglessOnly ? '#2ecc71' : 'transparent',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#000'
        }}>
          {egglessOnly && <Check size={12} strokeWidth={3} />}
        </div>
        <span style={{ fontSize: '0.85rem', fontWeight: 600, color: egglessOnly ? '#2ecc71' : 'var(--color-text-main)' }}>
          Eggless Cakes Only
        </span>
      </div>
    </div>
  );
}

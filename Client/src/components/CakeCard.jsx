import React from 'react';
import { Star, Plus, Check } from 'lucide-react';

export default function CakeCard({ cake, onSelectCake }) {
  return (
    <div className="glass-panel" style={{
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      borderRadius: 'var(--radius-md)',
      overflow: 'hidden',
      position: 'relative'
    }}>
      {/* Product Image Header */}
      <div style={{ position: 'relative', height: '230px', overflow: 'hidden' }}>
        <img
          src={cake.image}
          alt={cake.name}
          onError={(e) => {
            e.currentTarget.onerror = null;
            e.currentTarget.src = "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80";
          }}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            transition: 'transform 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.08)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        />

        {/* Badges */}
        <div style={{ position: 'absolute', top: '12px', left: '12px', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
          {cake.isBestSeller && (
            <span className="badge badge-gold">Best Seller</span>
          )}
          {cake.isEgglessAvailable && (
            <span className="badge badge-green">Eggless Available</span>
          )}
        </div>

        {/* Rating pill */}
        <div style={{
          position: 'absolute',
          bottom: '12px',
          right: '12px',
          background: 'rgba(15, 10, 10, 0.8)',
          backdropFilter: 'blur(8px)',
          padding: '4px 10px',
          borderRadius: 'var(--radius-full)',
          display: 'flex',
          alignItems: 'center',
          gap: '4px',
          fontSize: '0.8rem',
          fontWeight: 700,
          border: '1px solid rgba(255,255,255,0.1)'
        }}>
          <Star size={14} fill="var(--color-gold)" color="var(--color-gold)" />
          <span>{cake.rating}</span>
          <span style={{ color: 'var(--color-text-muted)', fontWeight: 400 }}>({cake.reviewsCount})</span>
        </div>
      </div>

      {/* Product Details */}
      <div style={{ padding: '20px', display: 'flex', flexDirection: 'column', flex: 1, justifyContent: 'space-between' }}>
        <div>
          <div style={{ fontSize: '0.75rem', color: 'var(--color-gold)', uppercase: true, letterSpacing: '0.1em', fontWeight: 700, marginBottom: '4px' }}>
            {cake.category} • {cake.flavour}
          </div>

          <h3 className="font-serif" style={{ fontSize: '1.25rem', marginBottom: '8px', lineHeight: 1.3 }}>
            {cake.name}
          </h3>

          <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '16px', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
            {cake.description}
          </p>
        </div>

        {/* Pricing & Action */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          paddingTop: '16px',
          borderTop: '1px solid var(--color-border)'
        }}>
          <div>
            <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)' }}>Starting from</div>
            <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#fff' }}>
              ₹{cake.price.toFixed(0)}
            </div>
          </div>

          <button 
            onClick={() => onSelectCake(cake)} 
            className="btn btn-primary"
            style={{ padding: '10px 18px', fontSize: '0.85rem' }}
          >
            <Plus size={16} />
            <span>Customize</span>
          </button>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { Sparkles, Award, Clock, Truck } from 'lucide-react';

export default function Hero({ onExploreClick }) {
  return (
    <section style={{
      position: 'relative',
      padding: '60px 0 40px',
      overflow: 'hidden'
    }}>
      <div className="container" style={{
        display: 'grid',
        gridTemplateColumns: '1.2fr 1fr',
        gap: '40px',
        alignItems: 'center'
      }}>
        {/* Left Column: Text & Features */}
        <div>
          <div className="badge badge-gold" style={{ marginBottom: '16px' }}>
            <Sparkles size={14} /> Artisanal & Handcrafted Daily
          </div>

          <h1 className="font-serif gold-text" style={{
            fontSize: '3.6rem',
            lineHeight: 1.15,
            marginBottom: '20px'
          }}>
            Pure Elegance Baked into Every Layer
          </h1>

          <p style={{
            fontSize: '1.1rem',
            color: 'var(--color-text-muted)',
            marginBottom: '32px',
            maxWidth: '560px'
          }}>
            Indulge in artisanal cakes prepared with organic Dutch cocoa, French butter, and wild berries. Customize size, writing, and dietary options with same-day express delivery.
          </p>

          <div style={{ display: 'flex', gap: '16px', marginBottom: '40px' }}>
            <button onClick={onExploreClick} className="btn btn-primary" style={{ padding: '14px 32px', fontSize: '1rem' }}>
              Explore Collection
            </button>
          </div>

          {/* Key Selling Features */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '16px',
            paddingTop: '20px',
            borderTop: '1px solid var(--color-border)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Award style={{ color: 'var(--color-gold)' }} size={24} />
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>Master Bakers</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>French Techniques</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Clock style={{ color: 'var(--color-gold)' }} size={24} />
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>Freshly Baked</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Made to Order</div>
              </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Truck style={{ color: 'var(--color-gold)' }} size={24} />
              <div>
                <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>Temperature Controlled</div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Express Delivery</div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Hero Visual Display */}
        <div style={{ position: 'relative' }}>
          <div className="glass-panel animate-float" style={{
            position: 'relative',
            borderRadius: 'var(--radius-lg)',
            overflow: 'hidden',
            padding: '12px',
            border: '1px solid var(--color-border-glow)'
          }}>
            <img
              src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80"
              alt="Royal Dark Truffle Cake"
              style={{
                width: '100%',
                height: '420px',
                objectFit: 'cover',
                borderRadius: 'var(--radius-md)'
              }}
            />
            {/* Overlay Badge */}
            <div style={{
              position: 'absolute',
              bottom: '24px',
              left: '24px',
              right: '24px',
              padding: '16px 20px',
              background: 'rgba(15, 10, 10, 0.85)',
              backdropFilter: 'blur(12px)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-border)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between'
            }}>
              <div>
                <div className="badge badge-gold" style={{ marginBottom: '4px' }}>Chef's Choice</div>
                <div className="font-serif" style={{ fontSize: '1.2rem', fontWeight: 700 }}>Royal Dark Truffle</div>
              </div>
              <div style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--color-gold)' }}>
                ₹649
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

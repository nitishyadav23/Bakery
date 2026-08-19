import React, { useState } from 'react';
import { X, Star, ShoppingBag, Check, Sparkles, Edit3 } from 'lucide-react';

const ADDONS = [
  { id: 'sparkler', name: 'Sparkler Candles (Set of 4)', price: 50 },
  { id: 'card', name: 'Handwritten Greeting Card', price: 30 },
  { id: 'topper', name: 'Gold Acrylic Birthday Topper', price: 80 }
];

export default function CakeDetailModal({ cake, onClose, onAddToCart }) {
  if (!cake) return null;

  const [selectedSize, setSelectedSize] = useState(cake.sizes[0] || { weight: "0.5 kg", multiplier: 1 });
  const [isEggless, setIsEggless] = useState(false);
  const [customText, setCustomText] = useState('');
  const [selectedAddons, setSelectedAddons] = useState([]);

  // Price Calculation
  const basePrice = cake.price * selectedSize.multiplier;
  const egglessExtra = isEggless ? 50 : 0;
  const addonsPrice = selectedAddons.reduce((sum, item) => sum + item.price, 0);
  const totalPrice = (basePrice + egglessExtra + addonsPrice);

  const toggleAddon = (addon) => {
    if (selectedAddons.some(a => a.id === addon.id)) {
      setSelectedAddons(selectedAddons.filter(a => a.id !== addon.id));
    } else {
      setSelectedAddons([...selectedAddons, addon]);
    }
  };

  const handleAddToCart = () => {
    const item = {
      cakeId: cake.id,
      cakeName: cake.name,
      cakeImage: cake.image,
      size: selectedSize.weight,
      isEggless,
      customText: customText.trim(),
      unitPrice: totalPrice,
      quantity: 1,
      addons: selectedAddons.map(a => a.name)
    };
    onAddToCart(item);
    onClose();
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="glass-panel" 
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '840px',
          maxHeight: '90vh',
          overflowY: 'auto',
          borderRadius: 'var(--radius-lg)',
          display: 'grid',
          gridTemplateColumns: '1fr 1.2fr',
          position: 'relative'
        }}
      >
        {/* Close Button */}
        <button 
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '16px',
            right: '16px',
            zIndex: 10,
            background: 'rgba(0,0,0,0.6)',
            border: '1px solid var(--color-border)',
            color: '#fff',
            width: '36px',
            height: '36px',
            borderRadius: '50%',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <X size={20} />
        </button>

        {/* Left Column: Image & Live Cake Tag Preview */}
        <div style={{ position: 'relative', background: '#000', padding: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
          <img
            src={cake.image}
            alt={cake.name}
            onError={(e) => {
              e.currentTarget.onerror = null;
              e.currentTarget.src = "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80";
            }}
            style={{
              width: '100%',
              height: '320px',
              objectFit: 'cover',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--color-border)'
            }}
          />

          {/* Live Message Preview Badge on Cake */}
          {customText && (
            <div style={{
              marginTop: '16px',
              padding: '10px 16px',
              background: 'linear-gradient(135deg, #fff 0%, #f3e5ab 100%)',
              color: '#000',
              borderRadius: 'var(--radius-md)',
              textAlign: 'center',
              boxShadow: 'var(--shadow-gold-glow)',
              width: '100%'
            }}>
              <div style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 700, color: 'var(--color-chocolate)' }}>
                ✨ Custom Writing Preview on Cake
              </div>
              <div className="font-serif" style={{ fontSize: '1.05rem', fontWeight: 700, marginTop: '2px', fontStyle: 'italic' }}>
                "{customText}"
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Customization Form */}
        <div style={{ padding: '32px 24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div>
            <div style={{ fontSize: '0.8rem', color: 'var(--color-gold)', fontWeight: 700 }}>{cake.category}</div>
            <h2 className="font-serif" style={{ fontSize: '1.8rem', marginBottom: '8px' }}>{cake.name}</h2>
            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>{cake.description}</p>
          </div>

          {/* Weight Selection */}
          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: 700, display: 'block', marginBottom: '8px', color: 'var(--color-gold-light)' }}>
              1. Select Weight / Size
            </label>
            <div style={{ display: 'flex', gap: '10px' }}>
              {cake.sizes.map((sz) => {
                const isSelected = selectedSize.weight === sz.weight;
                return (
                  <button
                    key={sz.weight}
                    type="button"
                    onClick={() => setSelectedSize(sz)}
                    style={{
                      flex: 1,
                      padding: '10px',
                      borderRadius: 'var(--radius-sm)',
                      background: isSelected ? 'rgba(212, 175, 55, 0.2)' : 'rgba(255,255,255,0.05)',
                      border: isSelected ? '1px solid var(--color-gold)' : '1px solid rgba(255,255,255,0.1)',
                      color: isSelected ? 'var(--color-gold-light)' : '#fff',
                      fontWeight: 600,
                      fontSize: '0.85rem',
                      cursor: 'pointer'
                    }}
                  >
                    {sz.weight}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Dietary Option (Eggless) */}
          {cake.isEgglessAvailable && (
            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: 700, display: 'block', marginBottom: '8px', color: 'var(--color-gold-light)' }}>
                2. Dietary Preference
              </label>
              <div style={{ display: 'flex', gap: '10px' }}>
                <button
                  type="button"
                  onClick={() => setIsEggless(false)}
                  style={{
                    flex: 1,
                    padding: '10px',
                    borderRadius: 'var(--radius-sm)',
                    background: !isEggless ? 'rgba(255,255,255,0.15)' : 'rgba(255,255,255,0.03)',
                    border: !isEggless ? '1px solid var(--color-text-main)' : '1px solid rgba(255,255,255,0.1)',
                    color: '#fff',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    cursor: 'pointer'
                  }}
                >
                  Standard Sponge
                </button>
                <button
                  type="button"
                  onClick={() => setIsEggless(true)}
                  style={{
                    flex: 1,
                    padding: '10px',
                    borderRadius: 'var(--radius-sm)',
                    background: isEggless ? 'rgba(46, 204, 113, 0.2)' : 'rgba(255,255,255,0.03)',
                    border: isEggless ? '1px solid #2ecc71' : '1px solid rgba(255,255,255,0.1)',
                    color: isEggless ? '#2ecc71' : '#fff',
                    fontWeight: 600,
                    fontSize: '0.85rem',
                    cursor: 'pointer'
                  }}
                >
                  🌱 Eggless (+₹50)
                </button>
              </div>
            </div>
          )}

          {/* Custom Message Writing */}
          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px', marginBottom: '6px', color: 'var(--color-gold-light)' }}>
              <Edit3 size={14} /> 3. Message on Cake (Optional)
            </label>
            <input
              type="text"
              placeholder="e.g. Happy 30th Birthday Alex!"
              value={customText}
              onChange={(e) => setCustomText(e.target.value.slice(0, 35))}
              style={{
                width: '100%',
                padding: '10px 14px',
                background: 'rgba(255,255,255,0.05)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-sm)',
                color: '#fff',
                fontSize: '0.9rem',
                outline: 'none'
              }}
            />
            <div style={{ fontSize: '0.7rem', color: 'var(--color-text-muted)', marginTop: '4px', textAlign: 'right' }}>
              {customText.length}/35 characters
            </div>
          </div>

          {/* Add-ons */}
          <div>
            <label style={{ fontSize: '0.85rem', fontWeight: 700, display: 'block', marginBottom: '8px', color: 'var(--color-gold-light)' }}>
              4. Celebration Add-ons
            </label>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {ADDONS.map((addon) => {
                const isSelected = selectedAddons.some(a => a.id === addon.id);
                return (
                  <div
                    key={addon.id}
                    onClick={() => toggleAddon(addon)}
                    style={{
                      padding: '8px 12px',
                      borderRadius: 'var(--radius-sm)',
                      background: isSelected ? 'rgba(212, 175, 55, 0.15)' : 'rgba(255,255,255,0.03)',
                      border: isSelected ? '1px solid var(--color-gold)' : '1px solid rgba(255,255,255,0.08)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '0.85rem',
                      cursor: 'pointer'
                    }}
                  >
                    <span>{addon.name}</span>
                    <span style={{ fontWeight: 700, color: 'var(--color-gold-light)' }}>+₹{addon.price}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Total & Submit Button */}
          <div style={{
            marginTop: 'auto',
            paddingTop: '16px',
            borderTop: '1px solid var(--color-border)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between'
          }}>
            <div>
              <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Total Amount</div>
              <div style={{ fontSize: '1.6rem', fontWeight: 800, color: 'var(--color-gold)' }}>
                ₹{totalPrice.toFixed(0)}
              </div>
            </div>

            <button onClick={handleAddToCart} className="btn btn-primary" style={{ padding: '12px 28px' }}>
              <ShoppingBag size={18} />
              <span>Add to Cart</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

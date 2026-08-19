import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, Tag, ArrowRight, ShoppingCart } from 'lucide-react';
import { validatePromo } from '../services/api';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  currencySymbol = '₹'
}) {
  if (!isOpen) return null;

  const [couponCode, setCouponCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [couponMsg, setCouponMsg] = useState('');

  const subtotal = cartItems.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
  const discount = (subtotal * discountPercent) / 100;
  const deliveryFee = subtotal > 999 || subtotal === 0 ? 0.00 : 99.00;
  const total = Math.max(0, subtotal - discount + deliveryFee);

  const applyCoupon = async () => {
    if (!couponCode.trim()) return;
    const res = await validatePromo(couponCode, subtotal);
    if (res.success && res.data) {
      setDiscountPercent(res.data.discountPercent || 10);
      setCouponMsg(`🎉 ${res.message || 'Discount applied!'}`);
    } else {
      setDiscountPercent(0);
      setCouponMsg(`❌ ${res.message || 'Invalid promo code'}`);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose} style={{ justifyContent: 'flex-end', padding: 0 }}>
      <div 
        className="glass-panel" 
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '440px',
          height: '100vh',
          borderRadius: '0',
          display: 'flex',
          flexDirection: 'column',
          position: 'relative',
          animation: 'slideInRight 0.3s ease-out'
        }}
      >
        {/* Header */}
        <div style={{
          padding: '20px 24px',
          borderBottom: '1px solid var(--color-border)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <ShoppingCart size={20} className="gold-text" />
            <h3 className="font-serif" style={{ fontSize: '1.3rem' }}>Your Artisanal Cart</h3>
          </div>
          <button 
            onClick={onClose}
            style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}
          >
            <X size={22} />
          </button>
        </div>

        {/* Cart Item List */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
          {cartItems.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '60px 20px', color: 'var(--color-text-muted)' }}>
              <ShoppingCart size={48} strokeWidth={1} style={{ marginBottom: '12px', opacity: 0.5 }} />
              <div style={{ fontSize: '1.1rem', fontWeight: 600 }}>Your cart is empty</div>
              <div style={{ fontSize: '0.85rem', marginTop: '4px' }}>Explore our handcrafted cakes to begin!</div>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {cartItems.map((item, idx) => (
                <div key={idx} style={{
                  padding: '14px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'rgba(255,255,255,0.03)',
                  border: '1px solid var(--color-border)',
                  display: 'flex',
                  gap: '14px'
                }}>
                  <img
                    src={item.cakeImage}
                    alt={item.cakeName}
                    onError={(e) => {
                      e.currentTarget.onerror = null;
                      e.currentTarget.src = "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80";
                    }}
                    style={{ width: '70px', height: '70px', borderRadius: 'var(--radius-sm)', objectFit: 'cover' }}
                  />
                  <div style={{ flex: 1 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                      <h4 style={{ fontSize: '0.95rem', fontWeight: 700 }}>{item.cakeName}</h4>
                      <button 
                        onClick={() => onRemoveItem(idx)}
                        style={{ background: 'none', border: 'none', color: 'var(--color-rose)', cursor: 'pointer' }}
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>

                    <div style={{ fontSize: '0.75rem', color: 'var(--color-gold-light)', marginTop: '2px' }}>
                      Size: {item.size} {item.isEggless && '• Eggless'}
                    </div>

                    {item.customText && (
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontStyle: 'italic', marginTop: '2px' }}>
                        Writing: "{item.customText}"
                      </div>
                    )}

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '8px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(0,0,0,0.4)', borderRadius: 'var(--radius-full)', padding: '2px 8px' }}>
                        <button 
                          onClick={() => onUpdateQuantity(idx, item.quantity - 1)}
                          style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}
                        >
                          <Minus size={12} />
                        </button>
                        <span style={{ fontSize: '0.85rem', fontWeight: 700 }}>{item.quantity}</span>
                        <button 
                          onClick={() => onUpdateQuantity(idx, item.quantity + 1)}
                          style={{ background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <div style={{ fontWeight: 800, color: 'var(--color-gold)' }}>
                        ₹{(item.unitPrice * item.quantity).toFixed(0)}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Summary & Checkout */}
        {cartItems.length > 0 && (
          <div style={{
            padding: '20px 24px',
            borderTop: '1px solid var(--color-border)',
            background: 'rgba(15,10,10,0.95)'
          }}>
            {/* Promo Code Input */}
            <div style={{ display: 'flex', gap: '8px', marginBottom: '16px' }}>
              <input
                type="text"
                placeholder="Promo Code (SWEET20)"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                style={{
                  flex: 1,
                  padding: '8px 12px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-sm)',
                  color: '#fff',
                  fontSize: '0.85rem'
                }}
              />
              <button onClick={applyCoupon} className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
                Apply
              </button>
            </div>
            {couponMsg && (
              <div style={{ fontSize: '0.75rem', marginBottom: '12px', color: discountPercent > 0 ? '#2ecc71' : 'var(--color-rose)' }}>
                {couponMsg}
              </div>
            )}

            {/* Price Calculations */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '16px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(0)}</span>
              </div>
              {discount > 0 && (
                <div style={{ display: 'flex', justifyContent: 'space-between', color: '#2ecc71' }}>
                  <span>Discount</span>
                  <span>-₹{discount.toFixed(0)}</span>
                </div>
              )}
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Delivery Fee</span>
                <span>₹{deliveryFee.toFixed(0)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', fontWeight: 800, color: '#fff', paddingTop: '8px', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
                <span>Total</span>
                <span className="gold-text">₹{total.toFixed(0)}</span>
              </div>
            </div>

            <button onClick={() => onProceedToCheckout({ cartItems, subtotal, discount, deliveryFee, total })} className="btn btn-primary" style={{ width: '100%', padding: '14px' }}>
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

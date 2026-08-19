import React, { useState } from 'react';
import { X, Search, CheckCircle2, Clock, Truck, Cake, PackageCheck } from 'lucide-react';
import { trackOrder } from '../services/api';

const STEPS = [
  { key: 'Received', label: 'Order Received', icon: Clock },
  { key: 'Baking', label: 'Oven Baking', icon: Cake },
  { key: 'Decorating', label: 'Artisanal Decorating', icon: Cake },
  { key: 'Out for Delivery', label: 'Out for Express Delivery', icon: Truck },
  { key: 'Delivered', label: 'Delivered', icon: PackageCheck }
];

export default function OrderTrackerModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [orderId, setOrderId] = useState('');
  const [loading, setLoading] = useState(false);
  const [orderData, setOrderData] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  const handleTrack = async (e) => {
    e.preventDefault();
    if (!orderId.trim()) return;

    setLoading(true);
    setErrorMsg('');
    const res = await trackOrder(orderId.trim());
    setLoading(false);

    if (res.success && res.data) {
      setOrderData(res.data);
    } else {
      setOrderData(null);
      setErrorMsg(res.message || 'Order ID not found.');
    }
  };

  const getStepIndex = (status) => {
    const idx = STEPS.findIndex(s => s.key === status);
    return idx >= 0 ? idx : 0;
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="glass-panel" 
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '680px',
          borderRadius: 'var(--radius-lg)',
          padding: '32px',
          position: 'relative'
        }}
      >
        <button 
          onClick={onClose}
          style={{ position: 'absolute', top: '20px', right: '20px', background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}
        >
          <X size={22} />
        </button>

        <div style={{ textAlign: 'center', marginBottom: '28px' }}>
          <h2 className="font-serif gold-text" style={{ fontSize: '2rem', marginBottom: '6px' }}>
            Live Order Tracker
          </h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--color-text-muted)' }}>
            Enter your 4-digit order code to track your cake's journey from kitchen to doorstep
          </p>
        </div>

        {/* Search Input */}
        <form onSubmit={handleTrack} style={{ display: 'flex', gap: '10px', marginBottom: '32px' }}>
          <input
            type="text"
            placeholder="e.g. ORD-9821"
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            style={{
              flex: 1,
              padding: '14px 20px',
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid var(--color-border)',
              borderRadius: 'var(--radius-full)',
              color: '#fff',
              fontSize: '1rem',
              outline: 'none'
            }}
          />
          <button type="submit" disabled={loading} className="btn btn-primary" style={{ padding: '0 28px' }}>
            <Search size={18} />
            <span>{loading ? 'Searching...' : 'Track'}</span>
          </button>
        </form>

        {errorMsg && (
          <div style={{ padding: '16px', borderRadius: 'var(--radius-sm)', background: 'rgba(224, 82, 99, 0.15)', color: '#ff8593', border: '1px solid rgba(224, 82, 99, 0.3)', textAlign: 'center', marginBottom: '20px' }}>
            {errorMsg}
          </div>
        )}

        {/* Order Details & Progress Timeline */}
        {orderData && (
          <div style={{
            padding: '24px',
            borderRadius: 'var(--radius-md)',
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid var(--color-border)'
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', paddingBottom: '16px', borderBottom: '1px solid var(--color-border)' }}>
              <div>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Order Reference</div>
                <div className="font-serif" style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--color-gold)' }}>
                  {orderData.id}
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>Customer</div>
                <div style={{ fontWeight: 700 }}>{orderData.customerName}</div>
              </div>
            </div>

            {/* Visual Step Tracker */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)', gap: '8px', textAlign: 'center', position: 'relative', marginTop: '20px' }}>
              {STEPS.map((stepItem, idx) => {
                const currentIdx = getStepIndex(orderData.status);
                const isCompleted = idx <= currentIdx;
                const isCurrent = idx === currentIdx;
                const IconComponent = stepItem.icon;

                return (
                  <div key={stepItem.key} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '50%',
                      background: isCompleted ? 'linear-gradient(135deg, var(--color-gold) 0%, var(--color-gold-dark) 100%)' : 'rgba(255,255,255,0.05)',
                      color: isCompleted ? '#000' : 'var(--color-text-muted)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      marginBottom: '8px',
                      boxShadow: isCurrent ? 'var(--shadow-gold-glow)' : 'none',
                      transition: 'all 0.3s'
                    }}>
                      <IconComponent size={20} />
                    </div>
                    <div style={{ fontSize: '0.75rem', fontWeight: isCurrent ? 700 : 500, color: isCompleted ? '#fff' : 'var(--color-text-muted)' }}>
                      {stepItem.label}
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ marginTop: '24px', paddingTop: '16px', borderTop: '1px solid var(--color-border)', fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
              <div>📍 Delivery Address: <span style={{ color: '#fff' }}>{orderData.deliveryAddress}</span></div>
              <div>🕒 Slot: <span style={{ color: '#fff' }}>{orderData.deliveryDate} ({orderData.deliveryTimeSlot})</span></div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

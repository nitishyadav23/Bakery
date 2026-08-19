import React, { useState } from 'react';
import { X, Calendar, Clock, MapPin, CreditCard, CheckCircle2, ShieldCheck } from 'lucide-react';
import { placeOrder } from '../services/api';

export default function CheckoutModal({ isOpen, onClose, cartData, onOrderSuccess }) {
  if (!isOpen || !cartData) return null;

  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);

  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [deliveryDate, setDeliveryDate] = useState(new Date().toISOString().split('T')[0]);
  const [deliveryTimeSlot, setDeliveryTimeSlot] = useState('14:00 - 16:00 (Afternoon)');
  const [paymentMethod, setPaymentMethod] = useState('Credit / Debit Card');

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    if (!customerName || !deliveryAddress || !phone) {
      alert('Please fill out all required fields');
      return;
    }

    setLoading(true);
    const orderPayload = {
      customerName,
      email,
      phone,
      deliveryAddress,
      deliveryDate,
      deliveryTimeSlot,
      items: cartData.cartItems,
      totalAmount: cartData.total,
      paymentMethod
    };

    const res = await placeOrder(orderPayload);
    setLoading(false);

    if (res.success && res.data) {
      setPlacedOrder(res.data);
      setStep(3); // Success Screen
      onOrderSuccess(res.data);
    } else {
      alert(res.message || 'Order failed. Please try again.');
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div 
        className="glass-panel" 
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '620px',
          maxHeight: '90vh',
          overflowY: 'auto',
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

        {step < 3 && (
          <div style={{ marginBottom: '24px' }}>
            <div style={{ fontSize: '0.8rem', color: 'var(--color-gold)', fontWeight: 700, textTransform: 'uppercase' }}>
              Step {step} of 2 • Checkout
            </div>
            <h2 className="font-serif" style={{ fontSize: '1.8rem' }}>
              {step === 1 ? 'Delivery Information' : 'Payment Details'}
            </h2>
          </div>
        )}

        {/* Step 1: Customer & Address Information */}
        {step === 1 && (
          <form onSubmit={(e) => { e.preventDefault(); setStep(2); }} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-muted)', display: 'block', marginBottom: '6px' }}>
                Full Name *
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Amelia Vance"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-sm)',
                  color: '#fff',
                  fontSize: '0.9rem'
                }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-muted)', display: 'block', marginBottom: '6px' }}>
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="amelia@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-sm)',
                    color: '#fff',
                    fontSize: '0.9rem'
                  }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-muted)', display: 'block', marginBottom: '6px' }}>
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  placeholder="+1 (555) 000-0000"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-sm)',
                    color: '#fff',
                    fontSize: '0.9rem'
                  }}
                />
              </div>
            </div>

            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-muted)', display: 'block', marginBottom: '6px' }}>
                Delivery Address *
              </label>
              <textarea
                required
                rows={2}
                placeholder="Street name, Apartment/Suite, City"
                value={deliveryAddress}
                onChange={(e) => setDeliveryAddress(e.target.value)}
                style={{
                  width: '100%',
                  padding: '12px 16px',
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid var(--color-border)',
                  borderRadius: 'var(--radius-sm)',
                  color: '#fff',
                  fontSize: '0.9rem',
                  resize: 'none'
                }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-muted)', display: 'block', marginBottom: '6px' }}>
                  Delivery Date
                </label>
                <input
                  type="date"
                  value={deliveryDate}
                  onChange={(e) => setDeliveryDate(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-sm)',
                    color: '#fff',
                    fontSize: '0.9rem'
                  }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-muted)', display: 'block', marginBottom: '6px' }}>
                  Time Slot
                </label>
                <select
                  value={deliveryTimeSlot}
                  onChange={(e) => setDeliveryTimeSlot(e.target.value)}
                  style={{
                    width: '100%',
                    padding: '12px 16px',
                    background: 'rgba(26,18,18,0.9)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-sm)',
                    color: '#fff',
                    fontSize: '0.9rem'
                  }}
                >
                  <option value="10:00 - 12:00 (Morning)">10:00 - 12:00 (Morning)</option>
                  <option value="14:00 - 16:00 (Afternoon)">14:00 - 16:00 (Afternoon)</option>
                  <option value="18:00 - 20:00 (Evening)">18:00 - 20:00 (Evening)</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ marginTop: '16px', padding: '14px' }}>
              Continue to Payment (₹{cartData.total.toFixed(0)})
            </button>
          </form>
        )}

        {/* Step 2: Payment Method */}
        {step === 2 && (
          <form onSubmit={handleSubmitOrder} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <div>
              <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--color-text-muted)', display: 'block', marginBottom: '10px' }}>
                Select Payment Mode
              </label>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {['Credit / Debit Card', 'UPI / Wallet', 'Cash on Delivery'].map((mode) => (
                  <label
                    key={mode}
                    style={{
                      padding: '14px 18px',
                      borderRadius: 'var(--radius-sm)',
                      background: paymentMethod === mode ? 'rgba(212, 175, 55, 0.15)' : 'rgba(255,255,255,0.03)',
                      border: paymentMethod === mode ? '1px solid var(--color-gold)' : '1px solid rgba(255,255,255,0.1)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '12px',
                      cursor: 'pointer'
                    }}
                  >
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === mode}
                      onChange={() => setPaymentMethod(mode)}
                      style={{ accentColor: 'var(--color-gold)' }}
                    />
                    <span style={{ fontSize: '0.95rem', fontWeight: 600 }}>{mode}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Simulated Encrypted Card Security */}
            <div style={{
              padding: '16px',
              borderRadius: 'var(--radius-sm)',
              background: 'rgba(255,255,255,0.03)',
              border: '1px dashed var(--color-border)',
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              fontSize: '0.8rem',
              color: 'var(--color-text-muted)'
            }}>
              <ShieldCheck size={24} style={{ color: 'var(--color-gold)' }} />
              <div>
                Payments are securely processed via end-to-end 256-bit SSL encryption.
              </div>
            </div>

            <div style={{ display: 'flex', gap: '12px' }}>
              <button type="button" onClick={() => setStep(1)} className="btn btn-secondary" style={{ flex: 1 }}>
                Back
              </button>
              <button type="submit" disabled={loading} className="btn btn-primary" style={{ flex: 2, padding: '14px' }}>
                {loading ? 'Processing Order...' : `Pay & Place Order (₹${cartData.total.toFixed(0)})`}
              </button>
            </div>
          </form>
        )}

        {/* Step 3: Success Confirmation Screen */}
        {step === 3 && placedOrder && (
          <div style={{ textAlign: 'center', padding: '20px 0' }}>
            <div style={{
              width: '72px',
              height: '72px',
              borderRadius: '50%',
              background: 'rgba(46, 204, 113, 0.15)',
              border: '2px solid #2ecc71',
              color: '#2ecc71',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 20px'
            }}>
              <CheckCircle2 size={40} />
            </div>

            <h2 className="font-serif gold-text" style={{ fontSize: '2rem', marginBottom: '8px' }}>
              Order Confirmed!
            </h2>
            <p style={{ fontSize: '0.95rem', color: 'var(--color-text-muted)', marginBottom: '24px' }}>
              Thank you, {placedOrder.customerName}. Your artisanal cake has been scheduled for baking!
            </p>

            {/* Order Tracking Code Display */}
            <div style={{
              padding: '20px',
              borderRadius: 'var(--radius-md)',
              background: 'rgba(212, 175, 55, 0.1)',
              border: '1px solid var(--color-gold)',
              marginBottom: '24px'
            }}>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Your Unique Tracking Code
              </div>
              <div className="font-serif" style={{ fontSize: '2.2rem', fontWeight: 800, color: 'var(--color-gold-light)', margin: '4px 0' }}>
                {placedOrder.id}
              </div>
              <div style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>
                Keep this code to track real-time baking & delivery progress.
              </div>
            </div>

            <button onClick={onClose} className="btn btn-primary" style={{ padding: '12px 32px' }}>
              Done & Return to Bakery
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

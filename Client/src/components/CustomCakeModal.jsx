import React, { useState } from 'react';
import { X, Sparkles, Image, Calendar, Users, MessageSquare, Phone, Send, CheckCircle2 } from 'lucide-react';
import { submitQuote } from '../services/api';

export default function CustomCakeModal({ isOpen, onClose, onNotify, currencySymbol = '₹' }) {
  const [formData, setFormData] = useState({
    customerName: '',
    email: '',
    phone: '',
    eventDate: '',
    guestCount: 25,
    flavourPreference: 'Belgian Chocolate & Truffle',
    tiers: 1,
    referenceImage: '',
    specialInstructions: ''
  });

  const [submitting, setSubmitting] = useState(false);
  const [submittedQuote, setSubmittedQuote] = useState(null);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.customerName || !formData.phone || !formData.eventDate) {
      alert('Please fill out your name, phone number, and event date.');
      return;
    }

    setSubmitting(true);
    const res = await submitQuote(formData);
    setSubmitting(false);

    if (res.success && res.data) {
      setSubmittedQuote(res.data);
      if (onNotify) onNotify(`✨ Custom cake request ${res.data.id} submitted!`);
    } else {
      alert(res.message || 'Submission failed');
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
          padding: '32px',
          borderRadius: 'var(--radius-lg)',
          position: 'relative',
          border: '1px solid var(--color-gold)'
        }}
      >
        <button
          onClick={onClose}
          style={{
            position: 'absolute',
            top: '20px',
            right: '20px',
            background: 'rgba(255,255,255,0.08)',
            border: 'none',
            color: '#fff',
            width: '32px',
            height: '32px',
            borderRadius: '50%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'pointer'
          }}
        >
          <X size={18} />
        </button>

        {submittedQuote ? (
          <div style={{ textAlign: 'center', padding: '30px 10px' }}>
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '50%',
                background: 'rgba(46, 204, 113, 0.2)',
                color: '#2ecc71',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto 20px'
              }}
            >
              <CheckCircle2 size={36} />
            </div>

            <h3 className="font-serif gold-text" style={{ fontSize: '1.8rem', marginBottom: '10px' }}>
              Custom Request Submitted!
            </h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.95rem', marginBottom: '20px' }}>
              Reference ID: <strong style={{ color: 'var(--color-gold)' }}>{submittedQuote.id}</strong>
            </p>

            <div
              style={{
                padding: '20px',
                background: 'rgba(255,255,255,0.03)',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--color-border)',
                textAlign: 'left',
                fontSize: '0.85rem',
                marginBottom: '24px'
              }}
            >
              <div style={{ marginBottom: '8px' }}>
                <strong>Guest Count:</strong> {submittedQuote.guestCount} guests ({submittedQuote.tiers} tier(s))
              </div>
              <div style={{ marginBottom: '8px' }}>
                <strong>Flavour:</strong> {submittedQuote.flavourPreference}
              </div>
              <div style={{ marginBottom: '8px' }}>
                <strong>Event Date:</strong> {submittedQuote.eventDate}
              </div>
              <div>
                <strong>Status:</strong>{' '}
                <span
                  style={{
                    padding: '2px 8px',
                    borderRadius: 'var(--radius-full)',
                    background: 'rgba(212, 175, 55, 0.2)',
                    color: 'var(--color-gold)',
                    fontWeight: 700
                  }}
                >
                  {submittedQuote.status}
                </span>
              </div>
            </div>

            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '24px' }}>
              Our Head Pastry Chef will review your vision and contact you at <strong>{submittedQuote.phone}</strong> with a formal price quote.
            </p>

            <button onClick={onClose} className="btn btn-primary" style={{ width: '100%', padding: '12px' }}>
              Return to Bakery Catalog
            </button>
          </div>
        ) : (
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-gold)', marginBottom: '4px' }}>
              <Sparkles size={18} />
              <span style={{ fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
                Bespoke Confectionery
              </span>
            </div>

            <h2 className="font-serif gold-text" style={{ fontSize: '2.2rem', marginBottom: '8px' }}>
              Design Your Custom Cake
            </h2>

            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.88rem', marginBottom: '24px' }}>
              Have a special theme, multi-tiered wedding vision, or custom celebration cake? Fill out your requirements below and our Master Baker will craft a personalized quotation.
            </p>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>
                    Your Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Eleanor Vance"
                    value={formData.customerName}
                    onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-sm)',
                      color: '#fff'
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-sm)',
                      color: '#fff'
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '16px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>
                    Event Date *
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.eventDate}
                    onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-sm)',
                      color: '#fff'
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>
                    Estimated Guests
                  </label>
                  <input
                    type="number"
                    min="5"
                    max="500"
                    value={formData.guestCount}
                    onChange={(e) => setFormData({ ...formData, guestCount: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      background: 'rgba(255,255,255,0.05)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-sm)',
                      color: '#fff'
                    }}
                  />
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>
                    Tiers
                  </label>
                  <select
                    value={formData.tiers}
                    onChange={(e) => setFormData({ ...formData, tiers: e.target.value })}
                    style={{
                      width: '100%',
                      padding: '10px 14px',
                      background: 'rgba(26,18,18,0.9)',
                      border: '1px solid var(--color-border)',
                      borderRadius: 'var(--radius-sm)',
                      color: '#fff'
                    }}
                  >
                    <option value={1}>1 Tier (Single Layer)</option>
                    <option value={2}>2 Tiers (Grand)</option>
                    <option value={3}>3 Tiers (Royal)</option>
                    <option value={4}>4+ Tiers (Masterpiece)</option>
                  </select>
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>
                  Preferred Flavour & Sponge Profile
                </label>
                <input
                  type="text"
                  placeholder="e.g. Dark Truffle Ganache with Salted Caramel & Roasted Hazelnuts"
                  value={formData.flavourPreference}
                  onChange={(e) => setFormData({ ...formData, flavourPreference: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-sm)',
                    color: '#fff'
                  }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>
                  Reference Design Photo URL (Pinterest / Instagram link)
                </label>
                <input
                  type="url"
                  placeholder="https://images.unsplash.com/photo-..."
                  value={formData.referenceImage}
                  onChange={(e) => setFormData({ ...formData, referenceImage: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-sm)',
                    color: '#fff'
                  }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>
                  Special Instructions, Theme, or Dietary Needs (e.g., Eggless, Nut-Free, Edible Flowers)
                </label>
                <textarea
                  rows={3}
                  placeholder="Describe your theme colors, cake writing, delivery venue details..."
                  value={formData.specialInstructions}
                  onChange={(e) => setFormData({ ...formData, specialInstructions: e.target.value })}
                  style={{
                    width: '100%',
                    padding: '10px 14px',
                    background: 'rgba(255,255,255,0.05)',
                    border: '1px solid var(--color-border)',
                    borderRadius: 'var(--radius-sm)',
                    color: '#fff'
                  }}
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn btn-primary"
                style={{
                  padding: '14px',
                  marginTop: '10px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  fontSize: '0.95rem'
                }}
              >
                <Send size={18} />
                <span>{submitting ? 'Submitting Design Request...' : 'Submit Custom Quote Request'}</span>
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}

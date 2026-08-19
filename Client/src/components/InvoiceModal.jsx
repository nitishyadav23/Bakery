import React from 'react';
import { X, Printer, Cake, CheckCircle2, MapPin, Calendar, CreditCard, ShieldCheck } from 'lucide-react';

export default function InvoiceModal({ isOpen, onClose, order, storeSettings }) {
  if (!isOpen || !order) return null;

  const currency = storeSettings?.currencySymbol || '₹';
  const storeName = storeSettings?.storeName || "L'Élite Bakery & Confectionery";

  const handlePrint = () => {
    window.print();
  };

  const taxRate = storeSettings?.taxRate || 5;
  const taxAmount = ((order.totalAmount || 0) * (taxRate / 100));

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div
        className="glass-panel"
        onClick={(e) => e.stopPropagation()}
        style={{
          width: '100%',
          maxWidth: '680px',
          maxHeight: '90vh',
          overflowY: 'auto',
          padding: '36px',
          borderRadius: 'var(--radius-lg)',
          position: 'relative',
          background: '#0d0808',
          border: '1px solid var(--color-gold)'
        }}
      >
        {/* Action Header */}
        <div className="no-print" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-gold)' }}>
            <CheckCircle2 size={20} />
            <span style={{ fontSize: '0.85rem', fontWeight: 700, textTransform: 'uppercase' }}>Commercial Tax Invoice</span>
          </div>

          <div style={{ display: 'flex', gap: '10px' }}>
            <button onClick={handlePrint} className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '0.85rem' }}>
              <Printer size={16} />
              <span>Print Invoice</span>
            </button>
            <button
              onClick={onClose}
              style={{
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
          </div>
        </div>

        {/* Invoice Printable Document Sheet */}
        <div id="printable-invoice-content" style={{ color: '#e0e0e0', fontSize: '0.85rem' }}>
          {/* Header & Logo */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', borderBottom: '2px dashed var(--color-border)', paddingBottom: '20px', marginBottom: '20px' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '6px' }}>
                <Cake size={24} style={{ color: 'var(--color-gold)' }} />
                <h2 className="font-serif gold-text" style={{ fontSize: '1.6rem', fontWeight: 800, margin: 0 }}>
                  {storeName}
                </h2>
              </div>
              <div style={{ color: 'var(--color-text-muted)', fontSize: '0.78rem' }}>
                Artisanal Confectionery • Licensed Commercial Bakery<br />
                {storeSettings?.contactEmail} • {storeSettings?.contactPhone}
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--color-gold)' }}>
                INVOICE #{order.id}
              </div>
              <div style={{ fontSize: '0.78rem', color: 'var(--color-text-muted)' }}>
                Date: {new Date(order.createdAt || Date.now()).toLocaleDateString()}<br />
                Status: <span style={{ color: '#2ecc71', fontWeight: 700 }}>{order.paymentStatus || 'PAID'}</span>
              </div>
            </div>
          </div>

          {/* Customer & Delivery Details */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '24px', background: 'rgba(255,255,255,0.02)', padding: '16px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
            <div>
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-gold)', fontWeight: 700, marginBottom: '6px' }}>
                Billed To (Customer)
              </div>
              <div style={{ fontWeight: 700, color: '#fff', fontSize: '0.95rem' }}>{order.customerName}</div>
              <div>Phone: {order.phone}</div>
              <div>Email: {order.email}</div>
            </div>

            <div>
              <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: 'var(--color-gold)', fontWeight: 700, marginBottom: '6px' }}>
                Delivery Destination & Slot
              </div>
              <div style={{ display: 'flex', gap: '6px', color: '#fff' }}>
                <MapPin size={14} style={{ color: 'var(--color-gold)', flexShrink: 0, marginTop: '3px' }} />
                <span>{order.deliveryAddress}</span>
              </div>
              <div style={{ marginTop: '4px', color: 'var(--color-text-muted)' }}>
                Date: {order.deliveryDate} ({order.deliveryTimeSlot})
              </div>
            </div>
          </div>

          {/* Order Items Table */}
          <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '24px' }}>
            <thead>
              <tr style={{ background: 'rgba(212, 175, 55, 0.1)', color: 'var(--color-gold-light)', textTransform: 'uppercase', fontSize: '0.75rem' }}>
                <th style={{ padding: '10px 12px', textAlign: 'left' }}>Item Description</th>
                <th style={{ padding: '10px 12px', textAlign: 'center' }}>Size / Specs</th>
                <th style={{ padding: '10px 12px', textAlign: 'center' }}>Qty</th>
                <th style={{ padding: '10px 12px', textAlign: 'right' }}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {order.items?.map((item, idx) => (
                <tr key={idx} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                  <td style={{ padding: '12px' }}>
                    <div style={{ fontWeight: 700, color: '#fff' }}>{item.cakeName}</div>
                    {item.customText && (
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-gold-light)', fontStyle: 'italic' }}>
                        Inscription: "{item.customText}"
                      </div>
                    )}
                    {item.addons && item.addons.length > 0 && (
                      <div style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)' }}>
                        Add-ons: {item.addons.join(', ')}
                      </div>
                    )}
                  </td>
                  <td style={{ padding: '12px', textAlign: 'center' }}>
                    {item.size} {item.isEggless ? '(Eggless)' : ''}
                  </td>
                  <td style={{ padding: '12px', textAlign: 'center' }}>{item.quantity}</td>
                  <td style={{ padding: '12px', textAlign: 'right', fontWeight: 700 }}>
                    {currency}{(item.unitPrice * item.quantity).toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Calculations Summary */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '24px' }}>
            <div style={{ width: '260px' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', color: 'var(--color-text-muted)' }}>
                <span>Subtotal:</span>
                <span>{currency}{(order.totalAmount - taxAmount).toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', color: 'var(--color-text-muted)' }}>
                <span>Est. Tax ({taxRate}%):</span>
                <span>{currency}{taxAmount.toFixed(2)}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '4px 0', color: 'var(--color-text-muted)' }}>
                <span>Delivery:</span>
                <span style={{ color: '#2ecc71' }}>Included</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderTop: '1px solid var(--color-border)', fontSize: '1.1rem', fontWeight: 800, color: 'var(--color-gold)' }}>
                <span>Total Paid:</span>
                <span>{currency}{order.totalAmount?.toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Footer Note */}
          <div style={{ textAlign: 'center', borderTop: '1px solid var(--color-border)', paddingTop: '16px', fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>
            Thank you for choosing {storeName}! We hope you enjoy your freshly baked creation.
          </div>
        </div>
      </div>
    </div>
  );
}

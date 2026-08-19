import React, { useEffect } from 'react';
import { Sparkles, CheckCircle } from 'lucide-react';

export default function Toast({ message, onClose }) {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div style={{
      position: 'fixed',
      bottom: '24px',
      right: '24px',
      zIndex: 2000,
      background: 'rgba(26, 18, 18, 0.95)',
      backdropFilter: 'blur(16px)',
      border: '1px solid var(--color-gold)',
      borderRadius: 'var(--radius-full)',
      padding: '12px 24px',
      color: '#fff',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      boxShadow: 'var(--shadow-gold-glow)',
      animation: 'fadeIn 0.3s cubic-bezier(0.4, 0, 0.2, 1)'
    }}>
      <Sparkles size={18} style={{ color: 'var(--color-gold)' }} />
      <span style={{ fontSize: '0.9rem', fontWeight: 600 }}>{message}</span>
    </div>
  );
}

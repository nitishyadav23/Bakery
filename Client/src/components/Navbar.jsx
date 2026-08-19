import React from 'react';
import { ShoppingBag, Search, Compass, ShieldCheck, Cake, Sparkles, User, Store } from 'lucide-react';

export default function Navbar({
  cartCount,
  onOpenCart,
  onOpenTracker,
  onOpenCustomModal,
  searchTerm,
  setSearchTerm,
  viewMode, // 'customer' or 'owner'
  onToggleViewMode,
  storeSettings
}) {
  const storeName = storeSettings?.storeName || "L'Élite Bakery";
  const isOwner = viewMode === 'owner';

  return (
    <header style={{
      position: 'sticky',
      top: 0,
      zIndex: 900,
      background: 'rgba(15, 10, 10, 0.9)',
      backdropFilter: 'blur(16px)',
      borderBottom: '1px solid rgba(212, 175, 55, 0.2)',
      padding: '14px 0'
    }}>
      {/* Commercial Store Announcement Notice Bar */}
      {storeSettings?.noticeBanner && (
        <div style={{
          background: 'linear-gradient(90deg, #1f1508 0%, #3d2b0f 50%, #1f1508 100%)',
          color: 'var(--color-gold-light)',
          textAlign: 'center',
          padding: '6px 12px',
          fontSize: '0.78rem',
          fontWeight: 600,
          borderBottom: '1px solid rgba(212,175,55,0.15)',
          marginTop: '-14px',
          marginBottom: '14px'
        }}>
          {storeSettings.noticeBanner}
        </div>
      )}

      <div className="container" style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '16px',
        flexWrap: 'wrap'
      }}>
        {/* Brand Logo & Mode Indicator */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px', cursor: 'pointer' }} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, var(--color-gold) 0%, var(--color-gold-dark) 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#000',
            boxShadow: 'var(--shadow-gold-glow)'
          }}>
            <Cake size={24} />
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="font-serif gold-text" style={{ fontSize: '1.4rem', fontWeight: 800, lineHeight: 1 }}>
                {storeName}
              </span>
              <span style={{
                padding: '2px 8px',
                borderRadius: 'var(--radius-full)',
                fontSize: '0.65rem',
                fontWeight: 800,
                textTransform: 'uppercase',
                background: isOwner ? 'rgba(212, 175, 55, 0.2)' : 'rgba(46, 204, 113, 0.2)',
                color: isOwner ? 'var(--color-gold)' : '#2ecc71',
                border: `1px solid ${isOwner ? 'var(--color-gold)' : '#2ecc71'}`
              }}>
                {isOwner ? 'Store Owner View' : 'Customer View'}
              </span>
            </div>
            <div style={{ fontSize: '0.68rem', textTransform: 'uppercase', letterSpacing: '0.18em', color: 'var(--color-text-muted)', marginTop: '2px' }}>
              Haute Confectionery E-Commerce
            </div>
          </div>
        </div>

        {/* Search Bar (Shown in Customer View) */}
        {!isOwner && (
          <div style={{
            position: 'relative',
            flex: '0 1 320px'
          }}>
            <Search size={16} style={{ position: 'absolute', left: '14px', top: '50%', transform: 'translateY(-50%)', color: 'var(--color-gold)' }} />
            <input
              type="text"
              placeholder="Search dark truffle, biscoff, vegan..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                width: '100%',
                padding: '8px 14px 8px 40px',
                background: 'rgba(255, 255, 255, 0.05)',
                border: '1px solid var(--color-border)',
                borderRadius: 'var(--radius-full)',
                color: '#fff',
                fontSize: '0.85rem',
                outline: 'none'
              }}
            />
          </div>
        )}

        {/* Header Action Controls */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {!isOwner && (
            <>
              {/* Custom Cake Builder Request Button */}
              <button onClick={onOpenCustomModal} className="btn btn-secondary" style={{ padding: '8px 14px', fontSize: '0.82rem' }}>
                <Sparkles size={15} style={{ color: 'var(--color-gold)' }} />
                <span>Custom Cake</span>
              </button>

              {/* Order Tracker Button */}
              <button onClick={onOpenTracker} className="btn btn-secondary" style={{ padding: '8px 14px', fontSize: '0.82rem' }}>
                <Compass size={15} />
                <span>Track Order</span>
              </button>

              {/* Shopping Cart Drawer Button */}
              <button
                onClick={onOpenCart}
                className="btn btn-primary"
                style={{ position: 'relative', padding: '9px 16px', fontSize: '0.82rem' }}
              >
                <ShoppingBag size={16} />
                <span>Cart</span>
                {cartCount > 0 && (
                  <span style={{
                    position: 'absolute',
                    top: '-6px',
                    right: '-6px',
                    background: 'var(--color-rose)',
                    color: '#fff',
                    borderRadius: '50%',
                    width: '20px',
                    height: '20px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontSize: '0.72rem',
                    fontWeight: 800,
                    border: '2px solid var(--color-bg-dark)',
                    boxShadow: '0 0 10px var(--color-rose)'
                  }}>
                    {cartCount}
                  </span>
                )}
              </button>
            </>
          )}

          {/* View Mode Switcher Toggle Button */}
          <button
            onClick={onToggleViewMode}
            className={`btn ${isOwner ? 'btn-primary' : 'btn-secondary'}`}
            style={{
              padding: '9px 16px',
              fontSize: '0.82rem',
              border: isOwner ? '1px solid var(--color-gold)' : '1px solid var(--color-border)',
              background: isOwner ? 'linear-gradient(135deg, var(--color-gold) 0%, var(--color-gold-dark) 100%)' : 'rgba(255,255,255,0.06)',
              color: isOwner ? '#000' : '#fff',
              fontWeight: 700
            }}
          >
            {isOwner ? (
              <>
                <User size={15} />
                <span>Switch to Customer Storefront</span>
              </>
            ) : (
              <>
                <Store size={15} style={{ color: 'var(--color-gold)' }} />
                <span>Store Owner Portal</span>
              </>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}

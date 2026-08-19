import React, { useState, useEffect } from 'react';
import {
  ShieldCheck, Plus, RefreshCw, DollarSign, Package, Cake, X, Edit3, Trash2,
  TrendingUp, FileText, CheckCircle2, AlertCircle, Sparkles, Settings, Eye, Printer, Filter
} from 'lucide-react';
import {
  fetchOrders, updateOrderStatus, createCakeProduct, updateCakeProduct,
  deleteCakeProduct, fetchQuotes, updateQuote, fetchSettings, updateSettings
} from '../services/api';

export default function AdminDashboard({ cakes, onRefreshCakes, onNotify, onOpenInvoice }) {
  const [activeTab, setActiveTab] = useState('orders'); // 'overview', 'orders', 'inventory', 'quotes', 'settings'

  // Data states
  const [orders, setOrders] = useState([]);
  const [quotes, setQuotes] = useState([]);
  const [storeSettingsData, setStoreSettingsData] = useState({
    storeName: "L'Élite Bakery & Confectionery",
    currencySymbol: "₹",
    taxRate: 5,
    freeDeliveryThreshold: 999,
    deliveryCharge: 99,
    noticeBanner: "✨ Free Express Delivery on orders over ₹999! Order before 2 PM for same-day delivery.",
    contactPhone: "+91 98765 43210",
    contactEmail: "orders@lelitebakery.com",
    acceptingOrders: true
  });

  const [loading, setLoading] = useState(false);

  // Order filters
  const [orderStatusFilter, setOrderStatusFilter] = useState('All');

  // Modals & Form states
  const [showAddCakeModal, setShowAddCakeModal] = useState(false);
  const [editingCake, setEditingCake] = useState(null);
  const [quotingItem, setQuotingItem] = useState(null);
  const [quoteInputPrice, setQuoteInputPrice] = useState('');

  // Cake Form State
  const [cakeFormData, setCakeFormData] = useState({
    name: '',
    category: 'Chocolate',
    price: '',
    description: '',
    flavour: '',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
    isEgglessAvailable: true,
    isBestSeller: false
  });

  const currency = storeSettingsData.currencySymbol || '₹';

  const loadAllAdminData = async () => {
    setLoading(true);
    const [ordRes, qteRes, setRes] = await Promise.all([
      fetchOrders(),
      fetchQuotes(),
      fetchSettings()
    ]);
    setLoading(false);

    if (ordRes && ordRes.success && ordRes.data) setOrders(ordRes.data);
    if (qteRes && qteRes.success && qteRes.data) setQuotes(qteRes.data);
    if (setRes && setRes.success && setRes.data) setStoreSettingsData(setRes.data);
  };

  useEffect(() => {
    loadAllAdminData();
  }, []);

  // Order Handlers
  const handleStatusChange = async (orderId, newStatus) => {
    const res = await updateOrderStatus(orderId, newStatus);
    if (res.success) {
      if (onNotify) onNotify(`Order ${orderId} updated to ${newStatus}`);
      setOrders(prev => prev.map(o => o.id === orderId ? { ...o, status: newStatus } : o));
    }
  };

  // Product Inventory Handlers
  const handleOpenAddCake = () => {
    setEditingCake(null);
    setCakeFormData({
      name: '',
      category: 'Chocolate',
      price: '',
      description: '',
      flavour: '',
      image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=800&q=80',
      isEgglessAvailable: true,
      isBestSeller: false
    });
    setShowAddCakeModal(true);
  };

  const handleOpenEditCake = (cake) => {
    setEditingCake(cake);
    setCakeFormData({
      name: cake.name,
      category: cake.category,
      price: cake.price,
      description: cake.description || '',
      flavour: cake.flavour || '',
      image: cake.image || '',
      isEgglessAvailable: cake.isEgglessAvailable,
      isBestSeller: cake.isBestSeller || false
    });
    setShowAddCakeModal(true);
  };

  const handleSaveCakeSubmit = async (e) => {
    e.preventDefault();
    if (!cakeFormData.name || !cakeFormData.price) return;

    if (editingCake) {
      const res = await updateCakeProduct(editingCake.id, cakeFormData);
      if (res.success) {
        if (onNotify) onNotify(`Updated "${cakeFormData.name}"!`);
        setShowAddCakeModal(false);
        onRefreshCakes();
      }
    } else {
      const res = await createCakeProduct(cakeFormData);
      if (res.success) {
        if (onNotify) onNotify(`🎉 Added "${cakeFormData.name}" to live store catalog!`);
        setShowAddCakeModal(false);
        onRefreshCakes();
      }
    }
  };

  const handleDeleteCake = async (cakeId, cakeName) => {
    if (window.confirm(`Are you sure you want to remove "${cakeName}" from the catalog?`)) {
      const res = await deleteCakeProduct(cakeId);
      if (res.success) {
        if (onNotify) onNotify(`Removed "${cakeName}" from store`);
        onRefreshCakes();
      }
    }
  };

  // Custom Quote Handlers
  const handleSaveQuotePrice = async (e) => {
    e.preventDefault();
    if (!quotingItem || !quoteInputPrice) return;

    const price = parseFloat(quoteInputPrice);
    const res = await updateQuote(quotingItem.id, { quotedPrice: price, status: 'Quote Sent' });
    if (res.success) {
      if (onNotify) onNotify(`Quote ${quotingItem.id} set to ${currency}${price}`);
      setQuotes(prev => prev.map(q => q.id === quotingItem.id ? { ...q, quotedPrice: price, status: 'Quote Sent' } : q));
      setQuotingItem(null);
      setQuoteInputPrice('');
    }
  };

  // Store Settings Handlers
  const handleSaveSettings = async (e) => {
    e.preventDefault();
    const res = await updateSettings(storeSettingsData);
    if (res.success) {
      if (onNotify) onNotify('✨ Store commercial settings updated!');
    }
  };

  // Analytics Metrics
  const totalRevenue = orders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
  const activeOrdersCount = orders.filter(o => o.status !== 'Delivered' && o.status !== 'Cancelled').length;
  const completedOrdersCount = orders.filter(o => o.status === 'Delivered').length;
  const avgOrderValue = orders.length > 0 ? (totalRevenue / orders.length) : 0;

  const filteredOrders = orderStatusFilter === 'All'
    ? orders
    : orders.filter(o => o.status === orderStatusFilter);

  return (
    <div style={{
      margin: '20px 0 40px',
      padding: '28px',
      borderRadius: 'var(--radius-lg)',
      background: 'rgba(16, 11, 11, 0.95)',
      border: '1px solid var(--color-gold)',
      boxShadow: 'var(--shadow-gold-glow)'
    }}>
      {/* Merchant Command Center Top Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '28px', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--color-gold)', fontSize: '0.8rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.1em' }}>
            <ShieldCheck size={18} />
            <span>Store Owner & Merchant Command Portal</span>
          </div>
          <h2 className="font-serif gold-text" style={{ fontSize: '2.2rem', margin: '4px 0 0' }}>
            {storeSettingsData.storeName || "Merchant Dashboard"}
          </h2>
        </div>

        {/* Tab Navigation Menu */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
          <button
            onClick={() => setActiveTab('overview')}
            className={`btn ${activeTab === 'overview' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '8px 16px', fontSize: '0.85rem' }}
          >
            <TrendingUp size={16} />
            <span>Analytics</span>
          </button>

          <button
            onClick={() => setActiveTab('orders')}
            className={`btn ${activeTab === 'orders' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '8px 16px', fontSize: '0.85rem', position: 'relative' }}
          >
            <Package size={16} />
            <span>Fulfillment ({orders.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('inventory')}
            className={`btn ${activeTab === 'inventory' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '8px 16px', fontSize: '0.85rem' }}
          >
            <Cake size={16} />
            <span>Catalog ({cakes.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('quotes')}
            className={`btn ${activeTab === 'quotes' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '8px 16px', fontSize: '0.85rem' }}
          >
            <Sparkles size={16} />
            <span>Custom Quotes ({quotes.length})</span>
          </button>

          <button
            onClick={() => setActiveTab('settings')}
            className={`btn ${activeTab === 'settings' ? 'btn-primary' : 'btn-secondary'}`}
            style={{ padding: '8px 16px', fontSize: '0.85rem' }}
          >
            <Settings size={16} />
            <span>Settings</span>
          </button>
        </div>
      </div>

      {/* Overview Analytics Bar */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '16px', marginBottom: '32px' }}>
        <div style={{ padding: '18px', borderRadius: 'var(--radius-md)', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(212, 175, 55, 0.15)', color: 'var(--color-gold)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <DollarSign size={22} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Gross Revenue</div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fff' }}>{currency}{totalRevenue.toFixed(0)}</div>
          </div>
        </div>

        <div style={{ padding: '18px', borderRadius: 'var(--radius-md)', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(46, 204, 113, 0.15)', color: '#2ecc71', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Package size={22} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Active In Kitchen</div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fff' }}>{activeOrdersCount} Orders</div>
          </div>
        </div>

        <div style={{ padding: '18px', borderRadius: 'var(--radius-md)', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(52, 152, 219, 0.15)', color: '#3498db', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <TrendingUp size={22} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Avg Order Value</div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fff' }}>{currency}{avgOrderValue.toFixed(0)}</div>
          </div>
        </div>

        <div style={{ padding: '18px', borderRadius: 'var(--radius-md)', background: 'rgba(255,255,255,0.03)', border: '1px solid var(--color-border)', display: 'flex', alignItems: 'center', gap: '14px' }}>
          <div style={{ width: '44px', height: '44px', borderRadius: '50%', background: 'rgba(224, 82, 99, 0.15)', color: 'var(--color-rose)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <Cake size={22} />
          </div>
          <div>
            <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', textTransform: 'uppercase' }}>Catalog Items</div>
            <div style={{ fontSize: '1.6rem', fontWeight: 800, color: '#fff' }}>{cakes.length} Products</div>
          </div>
        </div>
      </div>

      {/* TAB 1: OVERVIEW & ANALYTICS */}
      {activeTab === 'overview' && (
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '24px' }}>
          <div style={{ padding: '24px', borderRadius: 'var(--radius-md)', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--color-border)' }}>
            <h3 className="font-serif gold-text" style={{ fontSize: '1.4rem', marginBottom: '16px' }}>Business Performance Summary</h3>
            <p style={{ color: 'var(--color-text-muted)', fontSize: '0.9rem', marginBottom: '20px' }}>
              Real-time commercial metrics for your artisanal bakery. Monitor orders, popular cakes, and kitchen production bandwidth.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', marginBottom: '20px' }}>
              <div style={{ padding: '16px', background: 'rgba(0,0,0,0.3)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>Delivered Orders</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: '#2ecc71' }}>{completedOrdersCount}</div>
              </div>
              <div style={{ padding: '16px', background: 'rgba(0,0,0,0.3)', borderRadius: 'var(--radius-sm)' }}>
                <div style={{ color: 'var(--color-text-muted)', fontSize: '0.8rem' }}>Pending Custom Quotes</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--color-gold)' }}>
                  {quotes.filter(q => q.status === 'Pending Quote').length}
                </div>
              </div>
            </div>
          </div>

          <div style={{ padding: '24px', borderRadius: 'var(--radius-md)', background: 'rgba(255,255,255,0.02)', border: '1px solid var(--color-border)' }}>
            <h3 className="font-serif gold-text" style={{ fontSize: '1.4rem', marginBottom: '16px' }}>Top Selling Products</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {cakes.filter(c => c.isBestSeller).slice(0, 5).map(cake => (
                <div key={cake.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px', background: 'rgba(255,255,255,0.03)', borderRadius: 'var(--radius-sm)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <img src={cake.image} alt={cake.name} style={{ width: '40px', height: '40px', borderRadius: '6px', objectFit: 'cover' }} />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>{cake.name}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{cake.category}</div>
                    </div>
                  </div>
                  <div style={{ fontWeight: 800, color: 'var(--color-gold)' }}>{currency}{cake.price}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: ORDER FULFILLMENT MANAGEMENT */}
      {activeTab === 'orders' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '12px' }}>
            <h3 className="font-serif" style={{ fontSize: '1.4rem' }}>Live Kitchen & Order Fulfillment</h3>

            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', background: 'rgba(255,255,255,0.05)', padding: '6px 12px', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
                <Filter size={14} style={{ color: 'var(--color-gold)' }} />
                <span style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Filter:</span>
                <select
                  value={orderStatusFilter}
                  onChange={(e) => setOrderStatusFilter(e.target.value)}
                  style={{ background: 'none', border: 'none', color: '#fff', fontSize: '0.85rem', outline: 'none', cursor: 'pointer' }}
                >
                  <option value="All">All Statuses ({orders.length})</option>
                  <option value="Received">Received</option>
                  <option value="Baking">Baking</option>
                  <option value="Decorating">Decorating</option>
                  <option value="Out for Delivery">Out for Delivery</option>
                  <option value="Delivered">Delivered</option>
                  <option value="Cancelled">Cancelled</option>
                </select>
              </div>

              <button onClick={loadAllAdminData} className="btn btn-secondary" style={{ padding: '8px 14px', fontSize: '0.85rem' }}>
                <RefreshCw size={14} />
                <span>Refresh</span>
              </button>
            </div>
          </div>

          <div style={{ overflowX: 'auto', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
              <thead>
                <tr style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--color-gold-light)', borderBottom: '1px solid var(--color-border)' }}>
                  <th style={{ padding: '14px 16px' }}>Order ID</th>
                  <th style={{ padding: '14px 16px' }}>Customer Contact</th>
                  <th style={{ padding: '14px 16px' }}>Ordered Items & Writing</th>
                  <th style={{ padding: '14px 16px' }}>Slot</th>
                  <th style={{ padding: '14px 16px' }}>Amount</th>
                  <th style={{ padding: '14px 16px' }}>Status Control</th>
                  <th style={{ padding: '14px 16px' }}>Invoice</th>
                </tr>
              </thead>
              <tbody>
                {filteredOrders.length === 0 ? (
                  <tr>
                    <td colSpan={7} style={{ textAlign: 'center', padding: '36px', color: 'var(--color-text-muted)' }}>
                      No orders match the selected filter state.
                    </td>
                  </tr>
                ) : (
                  filteredOrders.map((ord) => (
                    <tr key={ord.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <td style={{ padding: '14px 16px', fontWeight: 800, color: 'var(--color-gold)' }}>{ord.id}</td>
                      <td style={{ padding: '14px 16px' }}>
                        <div style={{ fontWeight: 700, color: '#fff' }}>{ord.customerName}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{ord.phone}</div>
                        <div style={{ fontSize: '0.72rem', color: 'var(--color-text-muted)', maxWidth: '180px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{ord.deliveryAddress}</div>
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        {ord.items?.map((it, i) => (
                          <div key={i} style={{ marginBottom: '4px' }}>
                            <span style={{ fontWeight: 600, color: '#fff' }}>{it.cakeName} ({it.size})</span>
                            {it.customText && (
                              <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--color-gold-light)', fontStyle: 'italic' }}>
                                "{it.customText}"
                              </span>
                            )}
                          </div>
                        ))}
                      </td>
                      <td style={{ padding: '14px 16px', color: 'var(--color-text-muted)' }}>
                        {ord.deliveryDate}<br />
                        <span style={{ fontSize: '0.75rem' }}>{ord.deliveryTimeSlot}</span>
                      </td>
                      <td style={{ padding: '14px 16px', fontWeight: 800, color: '#fff' }}>
                        {currency}{ord.totalAmount?.toFixed(0)}
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        <select
                          value={ord.status}
                          onChange={(e) => handleStatusChange(ord.id, e.target.value)}
                          style={{
                            padding: '6px 12px',
                            borderRadius: 'var(--radius-full)',
                            background: 'rgba(26,18,18,0.9)',
                            border: '1px solid var(--color-gold)',
                            color: 'var(--color-gold-light)',
                            fontWeight: 700,
                            fontSize: '0.8rem',
                            cursor: 'pointer'
                          }}
                        >
                          <option value="Received">Received</option>
                          <option value="Baking">Baking</option>
                          <option value="Decorating">Decorating</option>
                          <option value="Out for Delivery">Out for Delivery</option>
                          <option value="Delivered">Delivered</option>
                          <option value="Cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        {onOpenInvoice && (
                          <button
                            onClick={() => onOpenInvoice(ord)}
                            className="btn btn-secondary"
                            style={{ padding: '6px 12px', fontSize: '0.75rem' }}
                          >
                            <Printer size={12} />
                            <span>Invoice</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 3: PRODUCT CATALOG INVENTORY MANAGEMENT */}
      {activeTab === 'inventory' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 className="font-serif" style={{ fontSize: '1.4rem' }}>Catalog Products & Stock</h3>
            <button onClick={handleOpenAddCake} className="btn btn-primary" style={{ padding: '10px 18px', fontSize: '0.85rem' }}>
              <Plus size={16} />
              <span>Add New Cake</span>
            </button>
          </div>

          <div style={{ overflowX: 'auto', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
              <thead>
                <tr style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--color-gold-light)', borderBottom: '1px solid var(--color-border)' }}>
                  <th style={{ padding: '14px 16px' }}>Product</th>
                  <th style={{ padding: '14px 16px' }}>Category</th>
                  <th style={{ padding: '14px 16px' }}>Base Price</th>
                  <th style={{ padding: '14px 16px' }}>Badges</th>
                  <th style={{ padding: '14px 16px' }}>Rating</th>
                  <th style={{ padding: '14px 16px', textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {cakes.map((cake) => (
                  <tr key={cake.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <img src={cake.image} alt={cake.name} style={{ width: '48px', height: '48px', borderRadius: '8px', objectFit: 'cover' }} />
                        <div>
                          <div style={{ fontWeight: 700, color: '#fff' }}>{cake.name}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{cake.flavour}</div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '14px 16px', color: 'var(--color-text-muted)' }}>{cake.category}</td>
                    <td style={{ padding: '14px 16px', fontWeight: 800, color: 'var(--color-gold)' }}>{currency}{cake.price}</td>
                    <td style={{ padding: '14px 16px' }}>
                      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                        {cake.isBestSeller && (
                          <span style={{ padding: '2px 8px', borderRadius: 'var(--radius-full)', background: 'rgba(212, 175, 55, 0.2)', color: 'var(--color-gold)', fontSize: '0.7rem', fontWeight: 700 }}>
                            Best Seller
                          </span>
                        )}
                        {cake.isEgglessAvailable && (
                          <span style={{ padding: '2px 8px', borderRadius: 'var(--radius-full)', background: 'rgba(46, 204, 113, 0.2)', color: '#2ecc71', fontSize: '0.7rem', fontWeight: 700 }}>
                            Eggless
                          </span>
                        )}
                      </div>
                    </td>
                    <td style={{ padding: '14px 16px' }}>⭐ {cake.rating} ({cake.reviewsCount})</td>
                    <td style={{ padding: '14px 16px', textAlign: 'right' }}>
                      <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end' }}>
                        <button onClick={() => handleOpenEditCake(cake)} className="btn btn-secondary" style={{ padding: '6px 10px', fontSize: '0.75rem' }}>
                          <Edit3 size={14} />
                          <span>Edit</span>
                        </button>
                        <button onClick={() => handleDeleteCake(cake.id, cake.name)} style={{ background: 'rgba(224,82,99,0.15)', border: '1px solid rgba(224,82,99,0.3)', color: 'var(--color-rose)', padding: '6px 10px', borderRadius: 'var(--radius-sm)', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.75rem' }}>
                          <Trash2 size={14} />
                          <span>Delete</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: CUSTOM CAKE QUOTES */}
      {activeTab === 'quotes' && (
        <div>
          <h3 className="font-serif" style={{ fontSize: '1.4rem', marginBottom: '20px' }}>Custom Cake Enquiry Requests</h3>

          <div style={{ overflowX: 'auto', borderRadius: 'var(--radius-md)', border: '1px solid var(--color-border)' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.85rem' }}>
              <thead>
                <tr style={{ background: 'rgba(255,255,255,0.05)', color: 'var(--color-gold-light)', borderBottom: '1px solid var(--color-border)' }}>
                  <th style={{ padding: '14px 16px' }}>Ref ID</th>
                  <th style={{ padding: '14px 16px' }}>Customer Contact</th>
                  <th style={{ padding: '14px 16px' }}>Event & Guests</th>
                  <th style={{ padding: '14px 16px' }}>Design & Flavours</th>
                  <th style={{ padding: '14px 16px' }}>Quote Price</th>
                  <th style={{ padding: '14px 16px' }}>Action</th>
                </tr>
              </thead>
              <tbody>
                {quotes.length === 0 ? (
                  <tr>
                    <td colSpan={6} style={{ textAlign: 'center', padding: '36px', color: 'var(--color-text-muted)' }}>
                      No custom quote inquiries submitted yet.
                    </td>
                  </tr>
                ) : (
                  quotes.map((q) => (
                    <tr key={q.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
                      <td style={{ padding: '14px 16px', fontWeight: 800, color: 'var(--color-gold)' }}>{q.id}</td>
                      <td style={{ padding: '14px 16px' }}>
                        <div style={{ fontWeight: 700, color: '#fff' }}>{q.customerName}</div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{q.phone}</div>
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        Date: {q.eventDate}<br />
                        <span style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)' }}>{q.guestCount} guests • {q.tiers} Tier(s)</span>
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        <div style={{ fontWeight: 600, color: '#fff' }}>{q.flavourPreference}</div>
                        {q.specialInstructions && (
                          <div style={{ fontSize: '0.75rem', color: 'var(--color-text-muted)', fontStyle: 'italic', maxWidth: '200px' }}>
                            "{q.specialInstructions}"
                          </div>
                        )}
                      </td>
                      <td style={{ padding: '14px 16px', fontWeight: 800, color: 'var(--color-gold)' }}>
                        {q.quotedPrice ? `${currency}${q.quotedPrice}` : <span style={{ color: 'var(--color-text-muted)' }}>Pending</span>}
                      </td>
                      <td style={{ padding: '14px 16px' }}>
                        <button
                          onClick={() => {
                            setQuotingItem(q);
                            setQuoteInputPrice(q.quotedPrice || '');
                          }}
                          className="btn btn-primary"
                          style={{ padding: '6px 12px', fontSize: '0.75rem' }}
                        >
                          <Edit3 size={12} />
                          <span>{q.quotedPrice ? 'Update Quote' : 'Set Quote'}</span>
                        </button>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: STORE COMMERCIAL SETTINGS */}
      {activeTab === 'settings' && (
        <div style={{ maxWidth: '640px' }}>
          <h3 className="font-serif gold-text" style={{ fontSize: '1.6rem', marginBottom: '16px' }}>
            Store Commercial Configuration
          </h3>

          <form onSubmit={handleSaveSettings} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>Bakery Store Name</label>
              <input
                type="text"
                value={storeSettingsData.storeName}
                onChange={(e) => setStoreSettingsData({ ...storeSettingsData, storeName: e.target.value })}
                style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>Currency Symbol</label>
                <input
                  type="text"
                  value={storeSettingsData.currencySymbol}
                  onChange={(e) => setStoreSettingsData({ ...storeSettingsData, currencySymbol: e.target.value })}
                  style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>Tax Rate (%)</label>
                <input
                  type="number"
                  value={storeSettingsData.taxRate}
                  onChange={(e) => setStoreSettingsData({ ...storeSettingsData, taxRate: parseFloat(e.target.value) || 0 })}
                  style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
                />
              </div>
            </div>

            <div>
              <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>Announcement Notice Banner Message</label>
              <input
                type="text"
                value={storeSettingsData.noticeBanner}
                onChange={(e) => setStoreSettingsData({ ...storeSettingsData, noticeBanner: e.target.value })}
                style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>Contact Phone</label>
                <input
                  type="text"
                  value={storeSettingsData.contactPhone}
                  onChange={(e) => setStoreSettingsData({ ...storeSettingsData, contactPhone: e.target.value })}
                  style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
                />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>Contact Email</label>
                <input
                  type="email"
                  value={storeSettingsData.contactEmail}
                  onChange={(e) => setStoreSettingsData({ ...storeSettingsData, contactEmail: e.target.value })}
                  style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary" style={{ padding: '12px', marginTop: '12px' }}>
              Save Commercial Settings
            </button>
          </form>
        </div>
      )}

      {/* MODAL: ADD / EDIT CAKE */}
      {showAddCakeModal && (
        <div className="modal-overlay" onClick={() => setShowAddCakeModal(false)}>
          <div className="glass-panel" onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: '540px', padding: '32px', borderRadius: 'var(--radius-lg)', position: 'relative' }}>
            <button onClick={() => setShowAddCakeModal(false)} style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>
              <X size={20} />
            </button>

            <h3 className="font-serif gold-text" style={{ fontSize: '1.6rem', marginBottom: '20px' }}>
              {editingCake ? `Edit Product: ${editingCake.name}` : 'Add New Cake to Store Catalog'}
            </h3>

            <form onSubmit={handleSaveCakeSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Cake Title *</label>
                <input type="text" required value={cakeFormData.name} onChange={(e) => setCakeFormData({ ...cakeFormData, name: e.target.value })} style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', color: '#fff' }} />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '14px' }}>
                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Category</label>
                  <select value={cakeFormData.category} onChange={(e) => setCakeFormData({ ...cakeFormData, category: e.target.value })} style={{ width: '100%', padding: '10px', background: 'rgba(26,18,18,0.9)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', color: '#fff' }}>
                    <option value="Chocolate">Chocolate</option>
                    <option value="Fruit">Fruit</option>
                    <option value="Caramel">Caramel</option>
                    <option value="Red Velvet">Red Velvet</option>
                    <option value="Wedding">Wedding</option>
                    <option value="Vegan">Vegan</option>
                  </select>
                </div>

                <div>
                  <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Base Price ({currency}) *</label>
                  <input type="number" step="0.01" required value={cakeFormData.price} onChange={(e) => setCakeFormData({ ...cakeFormData, price: e.target.value })} style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', color: '#fff' }} />
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Flavour Profile</label>
                <input type="text" placeholder="e.g. Belgian Dark Chocolate & Hazelnut" value={cakeFormData.flavour} onChange={(e) => setCakeFormData({ ...cakeFormData, flavour: e.target.value })} style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', color: '#fff' }} />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Image URL</label>
                <input type="url" value={cakeFormData.image} onChange={(e) => setCakeFormData({ ...cakeFormData, image: e.target.value })} style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', color: '#fff' }} />
              </div>

              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)' }}>Description</label>
                <textarea rows={2} value={cakeFormData.description} onChange={(e) => setCakeFormData({ ...cakeFormData, description: e.target.value })} style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', color: '#fff' }} />
              </div>

              <div style={{ display: 'flex', gap: '20px', margin: '4px 0' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', fontSize: '0.85rem' }}>
                  <input type="checkbox" checked={cakeFormData.isEgglessAvailable} onChange={(e) => setCakeFormData({ ...cakeFormData, isEgglessAvailable: e.target.checked })} />
                  <span>Eggless Available</span>
                </label>

                <label style={{ display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', fontSize: '0.85rem' }}>
                  <input type="checkbox" checked={cakeFormData.isBestSeller} onChange={(e) => setCakeFormData({ ...cakeFormData, isBestSeller: e.target.checked })} />
                  <span style={{ color: 'var(--color-gold)' }}>Feature as Best Seller</span>
                </label>
              </div>

              <button type="submit" className="btn btn-primary" style={{ padding: '12px', marginTop: '10px' }}>
                {editingCake ? 'Save Product Changes' : 'Publish Product to Live Catalog'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL: SET QUOTE PRICE */}
      {quotingItem && (
        <div className="modal-overlay" onClick={() => setQuotingItem(null)}>
          <div className="glass-panel" onClick={(e) => e.stopPropagation()} style={{ width: '100%', maxWidth: '420px', padding: '28px', borderRadius: 'var(--radius-lg)', position: 'relative' }}>
            <button onClick={() => setQuotingItem(null)} style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', color: '#fff', cursor: 'pointer' }}>
              <X size={20} />
            </button>

            <h3 className="font-serif gold-text" style={{ fontSize: '1.5rem', marginBottom: '12px' }}>
              Set Price Quote for {quotingItem.id}
            </h3>

            <p style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)', marginBottom: '16px' }}>
              Customer: <strong>{quotingItem.customerName}</strong> ({quotingItem.guestCount} guests, {quotingItem.tiers} Tier)
            </p>

            <form onSubmit={handleSaveQuotePrice} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              <div>
                <label style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', display: 'block', marginBottom: '4px' }}>Quoted Amount ({currency}) *</label>
                <input
                  type="number"
                  step="0.01"
                  required
                  placeholder="e.g. 2500"
                  value={quoteInputPrice}
                  onChange={(e) => setQuoteInputPrice(e.target.value)}
                  style={{ width: '100%', padding: '10px', background: 'rgba(255,255,255,0.05)', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', color: '#fff' }}
                />
              </div>

              <button type="submit" className="btn btn-primary" style={{ padding: '12px', marginTop: '6px' }}>
                Dispatch Quote to Customer
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

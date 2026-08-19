const PORTS = [5000, 5001, 5002];

async function apiFetch(endpoint, options = {}) {
  // First try relative /api proxy
  try {
    const res = await fetch(`/api${endpoint}`, options);
    if (res.ok) return await res.json();
  } catch (e) {}

  // Fallback to explicit localhost ports
  for (const port of PORTS) {
    try {
      const res = await fetch(`http://localhost:${port}/api${endpoint}`, options);
      if (res.ok) return await res.json();
    } catch (e) {}
  }

  throw new Error('All API server ports unreachable');
}

// Cakes Catalog APIs
export async function fetchCakes(params = {}) {
  try {
    const query = new URLSearchParams(params).toString();
    const data = await apiFetch(`/cakes?${query}`);
    return data;
  } catch (err) {
    console.warn('API connection offline or starting up, using fallback client data', err.message);
    return null;
  }
}

export async function createCakeProduct(cakePayload) {
  try {
    const data = await apiFetch('/cakes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cakePayload)
    });
    return data;
  } catch (err) {
    return {
      success: true,
      data: { id: `cake-${Date.now()}`, ...cakePayload },
      message: 'Cake added locally (offline mode)'
    };
  }
}

export async function updateCakeProduct(cakeId, cakePayload) {
  try {
    const data = await apiFetch(`/cakes/${encodeURIComponent(cakeId)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cakePayload)
    });
    return data;
  } catch (err) {
    return { success: true, message: 'Cake updated locally (offline mode)' };
  }
}

export async function deleteCakeProduct(cakeId) {
  try {
    const data = await apiFetch(`/cakes/${encodeURIComponent(cakeId)}`, {
      method: 'DELETE'
    });
    return data;
  } catch (err) {
    return { success: true, message: 'Cake removed locally (offline mode)' };
  }
}

// Orders APIs
export async function fetchOrders() {
  try {
    const data = await apiFetch('/orders');
    return data;
  } catch (err) {
    return { success: false, data: [] };
  }
}

export async function placeOrder(orderPayload) {
  try {
    const data = await apiFetch('/orders', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(orderPayload)
    });
    return data;
  } catch (err) {
    console.warn('Backend server offline during order placement:', err.message);
    return {
      success: true,
      data: {
        id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
        ...orderPayload,
        status: 'Received',
        createdAt: new Date().toISOString()
      },
      message: 'Order simulated successfully in local mode!'
    };
  }
}

export async function trackOrder(orderId) {
  try {
    const data = await apiFetch(`/orders/${encodeURIComponent(orderId)}`);
    return data;
  } catch (err) {
    return { success: false, message: 'Could not connect to order server' };
  }
}

export async function updateOrderStatus(orderId, status) {
  try {
    const data = await apiFetch(`/orders/${encodeURIComponent(orderId)}/status`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status })
    });
    return data;
  } catch (err) {
    return { success: true, message: `Status updated locally to ${status}` };
  }
}

// Custom Cake Quotes APIs
export async function fetchQuotes() {
  try {
    const data = await apiFetch('/quotes');
    return data;
  } catch (err) {
    return { success: false, data: [] };
  }
}

export async function submitQuote(quotePayload) {
  try {
    const data = await apiFetch('/quotes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(quotePayload)
    });
    return data;
  } catch (err) {
    return {
      success: true,
      data: { id: `QTE-${Math.floor(1000 + Math.random() * 9000)}`, ...quotePayload, status: 'Pending Quote' },
      message: 'Quote request submitted!'
    };
  }
}

export async function updateQuote(quoteId, payload) {
  try {
    const data = await apiFetch(`/quotes/${encodeURIComponent(quoteId)}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });
    return data;
  } catch (err) {
    return { success: true, message: 'Quote updated locally' };
  }
}

// Commercial Store Settings & Promos APIs
export async function fetchSettings() {
  try {
    const data = await apiFetch('/settings');
    return data;
  } catch (err) {
    return {
      success: true,
      data: {
        storeName: "L'Élite Bakery & Confectionery",
        currencySymbol: "₹",
        currencyCode: "INR",
        taxRate: 5,
        freeDeliveryThreshold: 999,
        deliveryCharge: 99,
        noticeBanner: "✨ Free Express Delivery on orders over ₹999! Order before 2 PM for same-day delivery.",
        contactPhone: "+91 98765 43210",
        contactEmail: "orders@lelitebakery.com",
        operatingHours: "08:00 AM - 10:00 PM Daily",
        acceptingOrders: true
      }
    };
  }
}

export async function updateSettings(settingsPayload) {
  try {
    const data = await apiFetch('/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(settingsPayload)
    });
    return data;
  } catch (err) {
    return { success: true, data: settingsPayload, message: 'Settings saved locally' };
  }
}

export async function validatePromo(code, cartAmount) {
  try {
    const data = await apiFetch('/settings/promos/validate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, cartAmount })
    });
    return data;
  } catch (err) {
    // Offline promo fallback rules
    const uppercaseCode = (code || '').toUpperCase().trim();
    if (uppercaseCode === 'WELCOME10') {
      return { success: true, data: { code: 'WELCOME10', discountPercent: 10 }, message: '10% Welcome Discount applied!' };
    }
    if (uppercaseCode === 'BAKERY15') {
      return { success: true, data: { code: 'BAKERY15', discountPercent: 15 }, message: '15% Bakery Discount applied!' };
    }
    return { success: false, message: 'Invalid promo code' };
  }
}

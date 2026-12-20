// prod-сборка (Vercel) по умолчанию ходит на Render-деплой; dev — на локальный бэкенд
const BASE = process.env.REACT_APP_API_URL ||
  (process.env.NODE_ENV === 'production'
    ? 'https://web-7-qj85.onrender.com'
    : 'http://localhost:8000');

// API отдаёт title (по ТЗ), фронт исторически использует name — мапим в одном месте
export const mapProduct = (p) => ({
  ...p,
  name: p.title,
  inStock: p.stock_quantity > 0,
});

export async function api(path, options = {}) {
  const token = localStorage.getItem('token');
  const res = await fetch(`${BASE}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(Array.isArray(body.detail) ? 'Check the form fields' : (body.detail || res.statusText));
  }
  return res.json();
}

export const getProducts = (params = {}) => {
  const qs = new URLSearchParams(
    Object.entries(params).filter(([, v]) => v !== undefined && v !== null && v !== '' && v !== 0)
  );
  return api(`/api/products?${qs}`);
};

export const getProduct = (id) => api(`/api/products/${id}`);

export const login = (email, password) =>
  api('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });

export const register = (email, password) =>
  api('/api/auth/register', { method: 'POST', body: JSON.stringify({ email, password }) });

export const getCart = () => api('/api/cart');
export const addCartItem = (product_id, quantity = 1) =>
  api('/api/cart/items', { method: 'POST', body: JSON.stringify({ product_id, quantity }) });
export const updateCartItem = (product_id, quantity) =>
  api(`/api/cart/items/${product_id}`, { method: 'PATCH', body: JSON.stringify({ quantity }) });
export const deleteCartItem = (product_id) =>
  api(`/api/cart/items/${product_id}`, { method: 'DELETE' });
export const applyPromoCode = (code) =>
  api('/api/cart/apply-promo', { method: 'POST', body: JSON.stringify({ code }) });

export const createProduct = (data) =>
  api('/api/products', { method: 'POST', body: JSON.stringify(data) });
export const updateProduct = (id, data) =>
  api(`/api/products/${id}`, { method: 'PUT', body: JSON.stringify(data) });
export const deleteProduct = (id) =>
  api(`/api/products/${id}`, { method: 'DELETE' });

// multipart-загрузка картинки (токен вручную, т.к. это не JSON)
export const uploadImage = async (file) => {
  const token = localStorage.getItem('token');
  const fd = new FormData();
  fd.append('file', file);
  const res = await fetch(`${BASE}/api/upload-image`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: fd,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.detail || res.statusText);
  }
  const data = await res.json();
  return data.url;
};

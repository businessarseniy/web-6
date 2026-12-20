import React, { createContext, useContext, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from './AuthContext';
import {
  getCart, addCartItem, updateCartItem, deleteCartItem, applyPromoCode,
} from '../api/client';

const CartContext = createContext();

const emptyCart = { items: [], subtotal: 0, total: 0, discount_percentage: 0, promoCode: '', promoError: '' };

// Серверный item -> формат, который ждут компоненты
const mapItem = (item) => ({
  id: item.id,
  name: item.product.title,
  price: item.product.price,
  images: item.product.images,
  category: item.product.category,
  quantity: item.quantity,
});

const normalize = (data) => ({
  ...emptyCart,
  items: data.items.map(mapItem),
  subtotal: data.subtotal,
  total: data.total,
  discount_percentage: data.discount_percentage,
  promoCode: data.promo_code || '',
});

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState(emptyCart);
  const [loaded, setLoaded] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth();

  // выход из аккаунта: корзина конкретного пользователя не должна
  // оставаться на экране у следующего (гостевого) пользователя
  useEffect(() => {
    if (!user) {
      setCart(emptyCart);
      setLoaded(false);
    }
  }, [user]);

  //Thunk-подход: API-вызов создаётся ТОЛЬКО после проверки токена,
  //иначе у гостя запрос уходит без авторизации и падает unhandled rejection
  const run = (makeRequest) => {
    if (!localStorage.getItem('token')) {
      navigate('/login');
      return;
    }
    if (!loaded) {
      getCart()
        .then((d) => setCart(normalize(d)))
        .catch(() => {})
        .finally(() => setLoaded(true));
    }
    makeRequest()
      .then((d) => setCart(normalize(d)))
      .catch((e) => setCart((c) => ({ ...c, promoError: e.message })));
  };

  const addToCart = (product) => run(() => addCartItem(product.id));
  const updateQuantity = (id, quantity) => run(() => updateCartItem(id, quantity));
  const removeFromCart = (id) => run(() => deleteCartItem(id));
  const clearCart = () =>
    run(() => Promise.all(cart.items.map((i) => deleteCartItem(i.id))).then(getCart));

  const applyPromo = (code) =>
    run(() =>
      applyPromoCode(code).catch((e) => {
        setCart((c) => ({ ...c, promoError: e.message }));
        throw e;
      })
    );

  const clearPromo = () =>
    setCart((c) => ({ ...c, promoCode: '', discount_percentage: 0, promoError: '' }));

  const getCartCount = () => cart.items.reduce((t, i) => t + i.quantity, 0);
  const getCartTotal = () => ({
    subtotal: cart.subtotal.toFixed(2),
    discount: (cart.subtotal - cart.total).toFixed(2),
    tax: '0.00',
    total: cart.total.toFixed(2),
  });

  return (
    <CartContext.Provider
      value={{
        cart, addToCart, removeFromCart, updateQuantity,
        applyPromo, clearPromo, clearCart, getCartCount, getCartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};

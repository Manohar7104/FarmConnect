import React, { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext();

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'ADD':
      const existing = state.find(
        (i) => i.productId === action.item.productId && i.farmerId === action.item.farmerId
      );
      if (existing) {
        return state.map((i) =>
          i.productId === action.item.productId ? { ...i, quantity: i.quantity + (action.item.quantity || 1) } : i
        );
      }
      return [...state, { ...action.item, quantity: action.item.quantity || 1 }];
    case 'REMOVE':
      return state.filter(
        (i) => !(i.productId === action.productId && i.farmerId === action.farmerId)
      );
    case 'UPDATE':
      return state.map((i) =>
        i.productId === action.productId && i.farmerId === action.farmerId
          ? { ...i, quantity: action.quantity }
          : i
      );
    case 'CLEAR':
      return [];
    default:
      return state;
  }
};

export const CartProvider = ({ children }) => {
  const [cart, dispatch] = useReducer(cartReducer, [], (init) => {
    try {
      const s = localStorage.getItem('farmconnect_cart');
      return s ? JSON.parse(s) : init;
    } catch {
      return init;
    }
  });

  useEffect(() => {
    localStorage.setItem('farmconnect_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (item) => dispatch({ type: 'ADD', item });
  const removeFromCart = (productId, farmerId) => dispatch({ type: 'REMOVE', productId, farmerId });
  const updateQuantity = (productId, farmerId, quantity) => dispatch({ type: 'UPDATE', productId, farmerId, quantity });
  const clearCart = () => dispatch({ type: 'CLEAR' });

  const cartTotal = cart.reduce((sum, i) => sum + (i.price || 0) * (i.quantity || 1), 0);
  const cartCount = cart.reduce((sum, i) => sum + (i.quantity || 1), 0);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartCount }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);

import { useContext, useCallback } from 'react';
import { CartContext } from '../context/CartContext';

/**
 * useCart hook — abstracts cart logic from CartContext
 */
const useCart = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }

  const {
    cartItems,
    addToCart: ctxAddToCart,
    removeFromCart: ctxRemoveFromCart,
    updateQty: ctxUpdateQty,
    clearCart: ctxClearCart,
    cartCount,
    cartSubtotal,
  } = context;

  const addToCart = useCallback(
    (product, qty = 1) => {
      ctxAddToCart(product, qty);
    },
    [ctxAddToCart]
  );

  const removeFromCart = useCallback(
    (cartItemId) => {
      ctxRemoveFromCart(cartItemId);
    },
    [ctxRemoveFromCart]
  );

  const updateQty = useCallback(
    (cartItemId, newQty) => {
      ctxUpdateQty(cartItemId, newQty);
    },
    [ctxUpdateQty]
  );

  const clearCart = useCallback(() => {
    ctxClearCart();
  }, [ctxClearCart]);

  return {
    cartItems,
    addToCart,
    removeFromCart,
    updateQty,
    clearCart,
    cartCount,
    cartSubtotal,
  };
};

export default useCart;

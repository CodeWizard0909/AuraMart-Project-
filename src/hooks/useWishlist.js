import { useContext, useCallback } from 'react';
import { CartContext } from '../context/CartContext';

/**
 * useWishlist hook — abstracts wishlist logic from CartContext
 */
const useWishlist = () => {
  const context = useContext(CartContext);

  if (!context) {
    throw new Error('useWishlist must be used within a CartProvider');
  }

  const {
    wishlistItems,
    addToWishlist: ctxAddToWishlist,
    removeFromWishlist: ctxRemoveFromWishlist,
    isInWishlist: ctxIsInWishlist,
    wishlistCount,
  } = context;

  const addToWishlist = useCallback(
    (product) => {
      ctxAddToWishlist(product);
    },
    [ctxAddToWishlist]
  );

  const removeFromWishlist = useCallback(
    (productId) => {
      ctxRemoveFromWishlist(productId);
    },
    [ctxRemoveFromWishlist]
  );

  const toggleWishlist = useCallback(
    (product) => {
      if (ctxIsInWishlist(product.id)) {
        ctxRemoveFromWishlist(product.id);
      } else {
        ctxAddToWishlist(product);
      }
    },
    [ctxIsInWishlist, ctxAddToWishlist, ctxRemoveFromWishlist]
  );

  const isInWishlist = useCallback(
    (productId) => {
      return ctxIsInWishlist(productId);
    },
    [ctxIsInWishlist]
  );

  return {
    wishlistItems,
    addToWishlist,
    removeFromWishlist,
    toggleWishlist,
    isInWishlist,
    wishlistCount,
  };
};

export default useWishlist;

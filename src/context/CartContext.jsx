import { createContext, useState, useEffect, useCallback, useMemo } from 'react';
import { v4 as uuidv4 } from 'uuid';
import { toast } from 'react-toastify';

export const CartContext = createContext();

const CART_KEY = 'auramart-cart';
const WISHLIST_KEY = 'auramart-wishlist';

export const CartProvider = ({ children }) => {
  // Cart state — load from localStorage
  const [cartItems, setCartItems] = useState(() => {
    try {
      const stored = localStorage.getItem(CART_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Wishlist state — load from localStorage
  const [wishlistItems, setWishlistItems] = useState(() => {
    try {
      const stored = localStorage.getItem(WISHLIST_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  // Persist cart to localStorage
  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(cartItems));
  }, [cartItems]);

  // Persist wishlist to localStorage
  useEffect(() => {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(wishlistItems));
  }, [wishlistItems]);

  // ——— Cart Actions ———

  const addToCart = useCallback((product, qty = 1) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.productId === product.id);
      if (existingIndex >= 0) {
        // Item exists — increment quantity
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + qty,
        };
        toast.success(`Updated "${product.title.substring(0, 25)}…" quantity ✓`);
        return updated;
      }
      // New item
      toast.success(`Added "${product.title.substring(0, 25)}…" to cart ✓`);
      return [
        ...prev,
        {
          cartItemId: uuidv4(),
          productId: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          category: product.category,
          quantity: qty,
        },
      ];
    });
  }, []);

  const removeFromCart = useCallback((cartItemId) => {
    setCartItems((prev) => {
      const item = prev.find((i) => i.cartItemId === cartItemId);
      if (item) {
        toast.info(`Removed "${item.title.substring(0, 25)}…" from cart`);
      }
      return prev.filter((i) => i.cartItemId !== cartItemId);
    });
  }, []);

  const updateQty = useCallback((cartItemId, newQty) => {
    if (newQty < 1) return;
    setCartItems((prev) =>
      prev.map((item) =>
        item.cartItemId === cartItemId
          ? { ...item, quantity: newQty }
          : item
      )
    );
  }, []);

  const clearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  // ——— Wishlist Actions ———

  const addToWishlist = useCallback((product) => {
    setWishlistItems((prev) => {
      if (prev.find((item) => item.id === product.id)) {
        return prev;
      }
      toast.success(`Added "${product.title.substring(0, 25)}…" to wishlist ♥`);
      return [...prev, product];
    });
  }, []);

  const removeFromWishlist = useCallback((productId) => {
    setWishlistItems((prev) => {
      const item = prev.find((i) => i.id === productId);
      if (item) {
        toast.info(`Removed from wishlist`);
      }
      return prev.filter((i) => i.id !== productId);
    });
  }, []);

  const isInWishlist = useCallback(
    (productId) => {
      return wishlistItems.some((item) => item.id === productId);
    },
    [wishlistItems]
  );

  // ——— Computed values ———

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems]
  );

  const cartSubtotal = useMemo(
    () =>
      Math.round(
        cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0) * 100
      ) / 100,
    [cartItems]
  );

  const wishlistCount = useMemo(() => wishlistItems.length, [wishlistItems]);

  const value = useMemo(
    () => ({
      cartItems,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      cartCount,
      cartSubtotal,
      wishlistItems,
      addToWishlist,
      removeFromWishlist,
      isInWishlist,
      wishlistCount,
    }),
    [
      cartItems,
      addToCart,
      removeFromCart,
      updateQty,
      clearCart,
      cartCount,
      cartSubtotal,
      wishlistItems,
      addToWishlist,
      removeFromWishlist,
      isInWishlist,
      wishlistCount,
    ]
  );

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};

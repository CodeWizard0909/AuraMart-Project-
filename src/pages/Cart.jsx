import React, { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { FiShoppingBag, FiArrowRight } from 'react-icons/fi';
import CartItem from '../components/CartItem';
import useCart from '../hooks/useCart';
import useCurrency from '../hooks/useCurrency';
import { calculateTax, calculateShipping } from '../utils/helpers';

const Cart = () => {
  const navigate = useNavigate();
  const { cartItems, removeFromCart, updateQty, cartSubtotal, cartCount } = useCart();
  const { formatPrice } = useCurrency();

  const tax = useMemo(() => calculateTax(cartSubtotal), [cartSubtotal]);
  const shipping = useMemo(() => calculateShipping(cartSubtotal), [cartSubtotal]);
  const grandTotal = useMemo(() => cartSubtotal + tax + shipping, [cartSubtotal, tax, shipping]);

  // Empty cart state
  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gray-100 dark:bg-gray-800 flex items-center justify-center">
            <FiShoppingBag className="w-12 h-12 text-gray-300 dark:text-gray-600" />
          </div>
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-2">
            Your Cart is Empty
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            Looks like you haven't added any products yet.
          </p>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition-colors"
          >
            Continue Shopping <FiArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.h1
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8"
        >
          Shopping Cart
          <span className="text-base font-normal text-gray-500 dark:text-gray-400 ml-3">
            ({cartCount} item{cartCount !== 1 ? 's' : ''})
          </span>
        </motion.h1>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart items list */}
          <div className="flex-1 space-y-4">
            <AnimatePresence mode="popLayout">
              {cartItems.map((item) => (
                <CartItem
                  key={item.cartItemId}
                  item={item}
                  onRemove={removeFromCart}
                  onQtyChange={updateQty}
                />
              ))}
            </AnimatePresence>
          </div>

          {/* Summary sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="lg:w-80"
          >
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 sticky top-24 space-y-4">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white">
                Order Summary
              </h3>

              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Subtotal ({cartCount} items)</span>
                  <span className="font-medium">{formatPrice(cartSubtotal)}</span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Tax (8%)</span>
                  <span className="font-medium">{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Shipping</span>
                  <span className="font-medium">
                    {shipping === 0 ? (
                      <span className="text-green-500">Free</span>
                    ) : (
                      formatPrice(shipping)
                    )}
                  </span>
                </div>
                {shipping > 0 && (
                  <p className="text-xs text-gray-400 dark:text-gray-500">
                    Free shipping on orders over {formatPrice(100)}
                  </p>
                )}
              </div>

              <div className="border-t border-gray-200 dark:border-gray-700 pt-4">
                <div className="flex justify-between text-gray-900 dark:text-white">
                  <span className="font-bold">Grand Total</span>
                  <span className="text-xl font-bold text-primary-600 dark:text-primary-400">
                    {formatPrice(grandTotal)}
                  </span>
                </div>
              </div>

              <button
                onClick={() => navigate('/checkout')}
                className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-all duration-200 hover:scale-[1.02] active:scale-95 mt-2"
              >
                Proceed to Checkout
                <FiArrowRight className="w-4 h-4" />
              </button>

              <Link
                to="/products"
                className="block text-center text-sm text-primary-600 dark:text-primary-400 font-medium hover:underline"
              >
                Continue Shopping
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Cart;

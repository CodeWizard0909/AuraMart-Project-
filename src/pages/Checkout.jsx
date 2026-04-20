import React, { useMemo, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useForm } from 'react-form'; // Wait, let me use standard react-hook-form
import { useForm as useHookForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { toast } from 'react-toastify';
import { FiArrowLeft, FiCheckCircle } from 'react-icons/fi';
import useCart from '../hooks/useCart';
import useCurrency from '../hooks/useCurrency';
import { calculateTax, calculateShipping } from '../utils/helpers';

// Validation schema
const schema = yup.object().shape({
  fullName: yup.string().required('Full name is required').min(3, 'Name too short'),
  email: yup.string().email('Invalid email format').required('Email is required'),
  address: yup.string().required('Address is required').min(5, 'Address too short'),
  city: yup.string().required('City is required'),
  zip: yup.string().required('ZIP code is required').matches(/^[0-9]{5,6}$/, 'Invalid ZIP'),
  cardNumber: yup.string().required('Card number is required').matches(/^[0-9]{16}$/, 'Must be 16 digits'),
});

const Checkout = () => {
  const navigate = useNavigate();
  const { cartItems, cartSubtotal, clearCart } = useCart();
  const { formatPrice } = useCurrency();

  const tax = useMemo(() => calculateTax(cartSubtotal), [cartSubtotal]);
  const shipping = useMemo(() => calculateShipping(cartSubtotal), [cartSubtotal]);
  const grandTotal = useMemo(() => cartSubtotal + tax + shipping, [cartSubtotal, tax, shipping]);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useHookForm({
    resolver: yupResolver(schema),
  });

  // Redirect if empty
  useEffect(() => {
    if (cartItems.length === 0) {
      navigate('/cart');
    }
  }, [cartItems, navigate]);

  const onSubmit = async (data) => {
    // Simulate API delay
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    toast.success('🎉 Order placed successfully!');
    clearCart();
    
    // Give time for toast to show
    setTimeout(() => {
      navigate('/');
    }, 2000);
  };

  if (cartItems.length === 0) return null;

  const InputField = ({ label, name, type = 'text', placeholder }) => (
    <div className="mb-4">
      <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-1.5">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        {...register(name)}
        className={`w-full px-4 py-2.5 bg-gray-50 dark:bg-gray-750 border rounded-xl text-sm text-gray-800 dark:text-gray-200 focus:outline-none focus:ring-2 transition-all ${
          errors[name]
            ? 'border-red-500 focus:ring-red-500/40'
            : 'border-gray-200 dark:border-gray-600 focus:ring-primary-500/40 focus:border-primary-500'
        }`}
      />
      {errors[name] && (
        <p className="mt-1 text-xs text-red-500 dark:text-red-400">
          {errors[name]?.message}
        </p>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/cart"
          className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 font-medium mb-6 transition-colors"
        >
          <FiArrowLeft className="w-4 h-4" /> Back to Cart
        </Link>

        <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white mb-8">
          Checkout securely
        </h1>

        <div className="flex flex-col lg:flex-row gap-8 items-start">
          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex-1 bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 sm:p-8 w-full"
          >
            <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6">
              Billing Information
            </h2>

            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
                <InputField label="Full Name" name="fullName" placeholder="John Doe" />
                <InputField label="Email Address" name="email" type="email" placeholder="john@example.com" />
              </div>
              
              <InputField label="Street Address" name="address" placeholder="123 Main St" />
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4">
                <InputField label="City" name="city" placeholder="New York" />
                <InputField label="ZIP / Postal Code" name="zip" placeholder="10001" />
              </div>

              <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-6 mt-8">
                Payment Method
              </h2>
              
              <InputField 
                label="Card Number (Demo only)" 
                name="cardNumber" 
                placeholder="1234123412341234" 
              />

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-6 py-3.5 px-6 rounded-xl bg-primary-600 hover:bg-primary-700 text-white font-bold transition-all duration-200 flex flex-row items-center justify-center gap-2 disabled:bg-gray-400 disabled:cursor-not-allowed hover:scale-[1.01] active:scale-[0.98]"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  <>
                    <FiCheckCircle className="w-5 h-5" />
                    Place Order • {formatPrice(grandTotal)}
                  </>
                )}
              </button>
            </form>
          </motion.div>

          {/* Sidebar */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="w-full lg:w-[400px]"
          >
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-6 sticky top-24">
              <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">
                Order Summary
              </h3>

              <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                {cartItems.map((item) => (
                  <div key={item.cartItemId} className="flex gap-3">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-12 h-12 rounded-lg object-contain bg-gray-50 dark:bg-gray-700 p-1"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-800 dark:text-gray-200 truncate">
                        {item.title}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <p className="text-sm font-semibold text-gray-900 dark:text-white">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>

              <div className="border-t border-gray-100 dark:border-gray-700 pt-4 space-y-3 text-sm">
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Subtotal</span>
                  <span className="font-medium text-gray-900 dark:text-gray-200">
                    {formatPrice(cartSubtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Tax</span>
                  <span className="font-medium text-gray-900 dark:text-gray-200">
                    {formatPrice(tax)}
                  </span>
                </div>
                <div className="flex justify-between text-gray-600 dark:text-gray-400">
                  <span>Shipping</span>
                  <span className="font-medium text-gray-900 dark:text-gray-200">
                    {shipping === 0 ? 'Free' : formatPrice(shipping)}
                  </span>
                </div>
              </div>

              <div className="border-t border-gray-100 dark:border-gray-700 mt-4 pt-4 flex justify-between items-center">
                <span className="font-bold text-gray-900 dark:text-white">Total</span>
                <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                  {formatPrice(grandTotal)}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

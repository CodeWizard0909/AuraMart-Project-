import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMinus, FiPlus, FiTrash2 } from 'react-icons/fi';
import { truncateText } from '../utils/helpers';
import ConfirmModal from './ConfirmModal';
import useCurrency from '../hooks/useCurrency';

/**
 * Single cart row with quantity controls
 */
const CartItem = React.memo(({ item, onRemove, onQtyChange }) => {
  const [showConfirm, setShowConfirm] = useState(false);
  const { formatPrice } = useCurrency();

  const lineTotal = item.price * item.quantity;

  return (
    <>
      <motion.div
        layout
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: 20 }}
        className="flex flex-col sm:flex-row items-start sm:items-center gap-4 p-4 bg-white dark:bg-gray-800 rounded-2xl shadow-sm"
      >
        {/* Image */}
        <div className="w-20 h-20 flex-shrink-0 bg-gray-50 dark:bg-gray-700/50 rounded-xl p-2 flex items-center justify-center">
          <img
            src={item.image}
            alt={item.title}
            className="max-h-full max-w-full object-contain"
          />
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-gray-800 dark:text-gray-100 text-sm">
            {truncateText(item.title, 50)}
          </h4>
          <p className="text-sm text-primary-600 dark:text-primary-400 font-medium mt-1">
            {formatPrice(item.price)} each
          </p>
        </div>

        {/* Quantity controls */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => onQtyChange(item.cartItemId, item.quantity - 1)}
            disabled={item.quantity <= 1}
            className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            <FiMinus className="w-3.5 h-3.5" />
          </button>
          <span className="w-8 text-center font-semibold text-gray-800 dark:text-white text-sm">
            {item.quantity}
          </span>
          <button
            onClick={() => onQtyChange(item.cartItemId, item.quantity + 1)}
            className="w-8 h-8 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
          >
            <FiPlus className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Line total */}
        <div className="text-right min-w-[80px]">
          <p className="font-bold text-gray-800 dark:text-white">
            {formatPrice(lineTotal)}
          </p>
        </div>

        {/* Remove button */}
        <button
          onClick={() => setShowConfirm(true)}
          className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
          aria-label="Remove item"
        >
          <FiTrash2 className="w-4 h-4" />
        </button>
      </motion.div>

      {/* Confirm modal */}
      <ConfirmModal
        isOpen={showConfirm}
        onClose={() => setShowConfirm(false)}
        onConfirm={() => onRemove(item.cartItemId)}
        title="Remove Item?"
        message={`Remove "${truncateText(item.title, 30)}" from your cart?`}
      />
    </>
  );
});

CartItem.displayName = 'CartItem';

export default CartItem;

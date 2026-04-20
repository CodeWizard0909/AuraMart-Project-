import React from 'react';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { motion } from 'framer-motion';

/**
 * Heart toggle button for wishlist
 */
const WishlistButton = React.memo(({ isWishlisted, onClick, size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
  };

  return (
    <motion.button
      whileTap={{ scale: 0.8 }}
      whileHover={{ scale: 1.15 }}
      onClick={(e) => {
        e.stopPropagation();
        e.preventDefault();
        onClick();
      }}
      className="p-2 rounded-full transition-colors duration-200 hover:bg-pink-50 dark:hover:bg-pink-900/30 focus:outline-none"
      aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
    >
      {isWishlisted ? (
        <FaHeart className={`${sizeClasses[size]} text-pink-500`} />
      ) : (
        <FaRegHeart className={`${sizeClasses[size]} text-gray-400 hover:text-pink-400`} />
      )}
    </motion.button>
  );
});

WishlistButton.displayName = 'WishlistButton';

export default WishlistButton;

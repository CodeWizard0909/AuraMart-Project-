import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiShoppingCart } from 'react-icons/fi';
import RatingStars from './RatingStars';
import WishlistButton from './WishlistButton';
import { truncateText, capitalize } from '../utils/helpers';
import useCart from '../hooks/useCart';
import useWishlist from '../hooks/useWishlist';
import useCurrency from '../hooks/useCurrency';

/**
 * Product card displayed in grids
 */
const ProductCard = React.memo(({ product, index = 0 }) => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { formatPrice } = useCurrency();

  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
  };

  const handleWishlistToggle = () => {
    toggleWishlist(product);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.05, ease: 'easeOut' }}
      whileHover={{ y: -4 }}
      className="group bg-white dark:bg-gray-800 rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden cursor-pointer flex flex-col"
      onClick={() => navigate(`/products/${product.id}`)}
    >
      {/* Image */}
      <div className="relative w-full h-56 bg-gray-50 dark:bg-gray-700/50 p-4 flex items-center justify-center overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Wishlist button overlay */}
        <div className="absolute top-3 right-3">
          <WishlistButton
            isWishlisted={isInWishlist(product.id)}
            onClick={handleWishlistToggle}
            size="md"
          />
        </div>
        {/* Category badge */}
        <span className="absolute top-3 left-3 px-3 py-1 text-xs font-semibold rounded-full bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300">
          {capitalize(product.category)}
        </span>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-gray-800 dark:text-gray-100 text-sm mb-1 leading-snug">
          {truncateText(product.title, 40)}
        </h3>

        <div className="mb-3">
          <RatingStars rate={product.rating.rate} count={product.rating.count} />
        </div>

        <div className="flex items-center justify-between mt-auto">
          <span className="text-lg font-bold text-primary-600 dark:text-primary-400">
            {formatPrice(product.price)}
          </span>
          <button
            onClick={handleAddToCart}
            className="flex items-center gap-1.5 px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white text-xs font-semibold rounded-xl transition-all duration-200 hover:scale-105 active:scale-95"
          >
            <FiShoppingCart className="w-3.5 h-3.5" />
            Add
          </button>
        </div>
      </div>
    </motion.div>
  );
});

ProductCard.displayName = 'ProductCard';

export default ProductCard;

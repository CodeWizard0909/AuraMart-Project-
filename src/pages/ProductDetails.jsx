import React, { useState, useEffect, useRef, useMemo } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Zoom } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/zoom';
import { FiArrowLeft, FiShoppingCart, FiMinus, FiPlus, FiPackage } from 'react-icons/fi';
import { fetchProductById, fetchAllProducts } from '../services/api';
import { capitalize, getStockStatus } from '../utils/helpers';
import RatingStars from '../components/RatingStars';
import WishlistButton from '../components/WishlistButton';
import ProductCard from '../components/ProductCard';
import { PageSkeleton } from '../components/Skeleton';
import useCart from '../hooks/useCart';
import useWishlist from '../hooks/useWishlist';
import useCurrency from '../hooks/useCurrency';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const qtyRef = useRef(null);
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { formatPrice } = useCurrency();

  const [product, setProduct] = useState(null);
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [qty, setQty] = useState(1);

  // Fetch product + all products for related
  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setError(null);
    setQty(1);

    Promise.all([fetchProductById(id), fetchAllProducts()])
      .then(([productData, allData]) => {
        if (mounted) {
          setProduct(productData);
          setAllProducts(allData);
        }
      })
      .catch((err) => {
        if (mounted) setError(err.message || 'Failed to load product');
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });

    return () => { mounted = false; };
  }, [id]);

  // Related products (same category, useMemo filtered)
  const relatedProducts = useMemo(() => {
    if (!product || !allProducts.length) return [];
    return allProducts
      .filter((p) => p.category === product.category && p.id !== product.id)
      .slice(0, 4);
  }, [product, allProducts]);

  const stock = product ? getStockStatus(product.id) : { inStock: true, count: 0 };

  const handleAddToCart = () => {
    if (product) {
      addToCart(product, qty);
    }
  };

  if (loading) return <PageSkeleton />;

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <FiPackage className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-800 dark:text-white mb-2">
            Product Not Found
          </h2>
          <p className="text-gray-500 mb-4">{error || 'This product could not be loaded.'}</p>
          <button
            onClick={() => navigate('/products')}
            className="px-6 py-2.5 bg-primary-600 text-white font-semibold rounded-xl hover:bg-primary-700 transition-colors"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-6"
        >
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
          >
            <FiArrowLeft className="w-4 h-4" />
            Back to Products
          </Link>
        </motion.div>

        {/* Product detail */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Image gallery (Swiper) */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden"
          >
            <Swiper
              modules={[Navigation, Pagination, Zoom]}
              navigation
              pagination={{ clickable: true }}
              zoom={true}
              className="w-full aspect-square"
            >
              <SwiperSlide>
                <div className="swiper-zoom-container flex items-center justify-center p-8 h-full bg-gray-50 dark:bg-gray-700/30">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
              </SwiperSlide>
              {/* Duplicate slide for gallery feel */}
              <SwiperSlide>
                <div className="swiper-zoom-container flex items-center justify-center p-12 h-full bg-gray-50 dark:bg-gray-700/30">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="max-h-full max-w-full object-contain scale-110"
                  />
                </div>
              </SwiperSlide>
            </Swiper>
          </motion.div>

          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-6"
          >
            {/* Category */}
            <span className="inline-block px-4 py-1.5 text-xs font-semibold rounded-full bg-primary-100 dark:bg-primary-900/40 text-primary-700 dark:text-primary-300">
              {capitalize(product.category)}
            </span>

            {/* Title */}
            <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white leading-snug">
              {product.title}
            </h1>

            {/* Rating */}
            <div className="flex items-center gap-3">
              <RatingStars rate={product.rating.rate} count={product.rating.count} />
              <span className="text-sm text-gray-500 dark:text-gray-400">
                {product.rating.rate} out of 5
              </span>
            </div>

            {/* Price */}
            <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">
              {formatPrice(product.price)}
            </div>

            {/* Stock */}
            <div className="flex items-center gap-2">
              <span
                className={`w-2.5 h-2.5 rounded-full ${
                  stock.inStock ? 'bg-green-400' : 'bg-red-400'
                }`}
              />
              <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                {stock.inStock ? `In Stock (${stock.count} available)` : 'Out of Stock'}
              </span>
            </div>

            {/* Description */}
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              {product.description}
            </p>

            {/* Quantity + Add to Cart */}
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-4">
              {/* Qty selector */}
              <div className="flex items-center gap-3 bg-gray-100 dark:bg-gray-700 rounded-xl p-1">
                <button
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="w-10 h-10 rounded-lg bg-white dark:bg-gray-600 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-500 transition-colors shadow-sm"
                >
                  <FiMinus className="w-4 h-4" />
                </button>
                <input
                  ref={qtyRef}
                  type="number"
                  min="1"
                  value={qty}
                  onChange={(e) => setQty(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-12 text-center bg-transparent text-gray-800 dark:text-white font-semibold text-lg focus:outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                />
                <button
                  onClick={() => setQty((q) => q + 1)}
                  className="w-10 h-10 rounded-lg bg-white dark:bg-gray-600 flex items-center justify-center text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-500 transition-colors shadow-sm"
                >
                  <FiPlus className="w-4 h-4" />
                </button>
              </div>

              <button
                onClick={handleAddToCart}
                disabled={!stock.inStock}
                className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-8 py-3 bg-primary-600 hover:bg-primary-700 disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold rounded-xl transition-all duration-200 hover:scale-105 active:scale-95"
              >
                <FiShoppingCart className="w-4 h-4" />
                Add to Cart
              </button>

              <WishlistButton
                isWishlisted={isInWishlist(product.id)}
                onClick={() => toggleWishlist(product)}
                size="lg"
              />
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-16">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">
              Related Products
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((p, i) => (
                <ProductCard key={p.id} product={p} index={i} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;

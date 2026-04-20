import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import useProducts from '../hooks/useProducts';
import useDebounce from '../hooks/useDebounce';
import ProductGrid from '../components/ProductGrid';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';
import SortDropdown from '../components/SortDropdown';
import CategoryTabs from '../components/CategoryTabs';
import { FiSliders } from 'react-icons/fi';

/**
 * Products listing page — /products
 * All filter/sort/search state lifted here and passed down
 */
const Products = () => {
  const {
    filteredProducts,
    categories,
    loading,
    error,
    searchQuery,
    selectedCategories,
    priceRange,
    sortBy,
    handleSearch,
    handleCategoryChange,
    handleCategorySelect,
    handlePriceRange,
    handleSort,
    clearFilters,
    retry,
  } = useProducts();

  const [showMobileFilters, setShowMobileFilters] = useState(false);

  // Debounced search
  const [localSearch, setLocalSearch] = useState('');
  const debouncedSearch = useDebounce(localSearch, 300);

  // Sync debounced value to filter
  React.useEffect(() => {
    handleSearch(debouncedSearch);
  }, [debouncedSearch, handleSearch]);

  const handleSearchChange = useCallback((val) => {
    setLocalSearch(val);
  }, []);

  // Active category for tabs (single selection or "all")
  const activeTab = selectedCategories.length === 1 ? selectedCategories[0] : 'all';

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6"
        >
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-white">
            All Products
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1 text-sm">
            Browse our complete collection
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div className="mb-6">
          <CategoryTabs
            categories={categories}
            activeCategory={activeTab}
            onSelect={handleCategorySelect}
          />
        </div>

        {/* Search + Sort row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 mb-6">
          <SearchBar
            value={localSearch}
            onChange={handleSearchChange}
            resultCount={loading ? undefined : filteredProducts.length}
          />
          <div className="flex items-center gap-3 ml-auto">
            <SortDropdown value={sortBy} onChange={handleSort} />
            {/* Mobile filter toggle */}
            <button
              onClick={() => setShowMobileFilters(!showMobileFilters)}
              className="lg:hidden flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-750 transition-colors"
            >
              <FiSliders className="w-4 h-4" />
              Filters
            </button>
          </div>
        </div>

        {/* Main content — Sidebar + Grid */}
        <div className="flex gap-8">
          {/* Desktop sidebar */}
          <div className="hidden lg:block w-64 flex-shrink-0">
            <Filters
              categories={categories}
              selectedCategories={selectedCategories}
              onCategoryChange={handleCategoryChange}
              priceRange={priceRange}
              onPriceRange={handlePriceRange}
              onClear={clearFilters}
            />
          </div>

          {/* Mobile filters */}
          {showMobileFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden w-full mb-6"
            >
              <Filters
                categories={categories}
                selectedCategories={selectedCategories}
                onCategoryChange={handleCategoryChange}
                priceRange={priceRange}
                onPriceRange={handlePriceRange}
                onClear={clearFilters}
              />
            </motion.div>
          )}

          {/* Product grid */}
          <div className="flex-1 min-w-0">
            <ProductGrid
              products={filteredProducts}
              loading={loading}
              error={error}
              onRetry={retry}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Products;

import { useState, useEffect, useMemo, useCallback } from 'react';
import { fetchAllProducts, fetchCategories } from '../services/api';

/**
 * useProducts hook — fetches, filters, sorts, and searches products
 */
const useProducts = () => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Filter & sort state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [priceRange, setPriceRange] = useState('all');
  const [sortBy, setSortBy] = useState('default');

  // Fetch products on mount
  useEffect(() => {
    let isMounted = true;

    const loadData = async () => {
      try {
        setLoading(true);
        setError(null);
        const [productsData, categoriesData] = await Promise.all([
          fetchAllProducts(),
          fetchCategories(),
        ]);
        if (isMounted) {
          setProducts(productsData);
          setCategories(categoriesData);
        }
      } catch (err) {
        if (isMounted) {
          setError(err.message || 'Failed to fetch products');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadData();

    return () => {
      isMounted = false;
    };
  }, []);

  // Retry handler
  const retry = useCallback(() => {
    setProducts([]);
    setCategories([]);
    setLoading(true);
    setError(null);

    Promise.all([fetchAllProducts(), fetchCategories()])
      .then(([productsData, categoriesData]) => {
        setProducts(productsData);
        setCategories(categoriesData);
      })
      .catch((err) => {
        setError(err.message || 'Failed to fetch products');
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  // Price range filter helper
  const matchesPriceRange = useCallback((price, range) => {
    switch (range) {
      case 'under50':
        return price < 50;
      case '50to200':
        return price >= 50 && price <= 200;
      case '200to500':
        return price >= 200 && price <= 500;
      case '500plus':
        return price > 500;
      default:
        return true;
    }
  }, []);

  // Filtered + sorted product list (useMemo)
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.description.toLowerCase().includes(query) ||
          p.category.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategories.length > 0) {
      result = result.filter((p) =>
        selectedCategories.includes(p.category)
      );
    }

    // Price range filter
    if (priceRange !== 'all') {
      result = result.filter((p) => matchesPriceRange(p.price, priceRange));
    }

    // Sorting
    switch (sortBy) {
      case 'price-asc':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating.rate - a.rating.rate);
        break;
      default:
        break;
    }

    return result;
  }, [products, searchQuery, selectedCategories, priceRange, sortBy, matchesPriceRange]);

  // Handlers with useCallback
  const handleSearch = useCallback((query) => {
    setSearchQuery(query);
  }, []);

  const handleCategoryChange = useCallback((category) => {
    setSelectedCategories((prev) => {
      if (prev.includes(category)) {
        return prev.filter((c) => c !== category);
      }
      return [...prev, category];
    });
  }, []);

  const handleCategorySelect = useCallback((category) => {
    if (category === 'all') {
      setSelectedCategories([]);
    } else {
      setSelectedCategories([category]);
    }
  }, []);

  const handlePriceRange = useCallback((range) => {
    setPriceRange(range);
  }, []);

  const handleSort = useCallback((sort) => {
    setSortBy(sort);
  }, []);

  const clearFilters = useCallback(() => {
    setSearchQuery('');
    setSelectedCategories([]);
    setPriceRange('all');
    setSortBy('default');
  }, []);

  return {
    products,
    categories,
    filteredProducts,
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
  };
};

export default useProducts;

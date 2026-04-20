import React from 'react';
import { capitalize } from '../utils/helpers';
import { FiFilter } from 'react-icons/fi';
import useCurrency from '../hooks/useCurrency';

const getPriceRanges = (formatPrice) => [
  { value: 'all', label: 'All Prices' },
  { value: 'under50', label: `Under ${formatPrice(50)}` },
  { value: '50to200', label: `${formatPrice(50)} – ${formatPrice(200)}` },
  { value: '200to500', label: `${formatPrice(200)} – ${formatPrice(500)}` },
  { value: '500plus', label: `${formatPrice(500)}+` },
];

/**
 * Sidebar filters: category checkboxes + price range
 */
const Filters = React.memo(
  ({ categories, selectedCategories, onCategoryChange, priceRange, onPriceRange, onClear }) => {
    const { formatPrice } = useCurrency();
    const priceRanges = getPriceRanges(formatPrice);

    return (
      <aside className="bg-white dark:bg-gray-800 rounded-2xl shadow-md p-5 space-y-6 h-fit sticky top-24">
        <div className="flex items-center justify-between">
          <h3 className="font-bold text-gray-800 dark:text-white flex items-center gap-2">
            <FiFilter className="w-4 h-4" />
            Filters
          </h3>
          <button
            onClick={onClear}
            className="text-xs text-primary-600 dark:text-primary-400 font-medium hover:underline"
          >
            Clear All
          </button>
        </div>

        {/* Category filter */}
        <div>
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Categories
          </h4>
          <div className="space-y-2">
            {categories.map((category) => (
              <label
                key={category}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={selectedCategories.includes(category)}
                  onChange={() => onCategoryChange(category)}
                  className="w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700"
                />
                <span className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors">
                  {capitalize(category)}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Price range filter */}
        <div>
          <h4 className="text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
            Price Range
          </h4>
          <div className="space-y-2">
            {priceRanges.map((range) => (
              <label
                key={range.value}
                className="flex items-center gap-3 cursor-pointer group"
              >
                <input
                  type="radio"
                  name="priceRange"
                  value={range.value}
                  checked={priceRange === range.value}
                  onChange={() => onPriceRange(range.value)}
                  className="w-4 h-4 border-gray-300 text-primary-600 focus:ring-primary-500 dark:border-gray-600 dark:bg-gray-700"
                />
                <span className="text-sm text-gray-600 dark:text-gray-400 group-hover:text-gray-800 dark:group-hover:text-gray-200 transition-colors">
                  {range.label}
                </span>
              </label>
            ))}
          </div>
        </div>
      </aside>
    );
  }
);

Filters.displayName = 'Filters';

export default Filters;

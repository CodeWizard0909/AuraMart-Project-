import React from 'react';
import { motion } from 'framer-motion';
import { capitalize } from '../utils/helpers';

/**
 * Horizontal scrollable category tabs with animated underline
 */
const CategoryTabs = React.memo(({ categories, activeCategory, onSelect }) => {
  const allTabs = ['all', ...categories];

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
      {allTabs.map((category) => {
        const isActive =
          category === 'all'
            ? activeCategory === 'all' || activeCategory === ''
            : activeCategory === category;

        return (
          <button
            key={category}
            onClick={() => onSelect(category)}
            className={`relative px-5 py-2 text-sm font-medium whitespace-nowrap rounded-full transition-colors duration-200 ${
              isActive
                ? 'text-primary-700 dark:text-primary-300'
                : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            {category === 'all' ? 'All' : capitalize(category)}
            {isActive && (
              <motion.div
                layoutId="categoryTabIndicator"
                className="absolute inset-0 bg-primary-100 dark:bg-primary-900/30 rounded-full -z-10"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
          </button>
        );
      })}
    </div>
  );
});

CategoryTabs.displayName = 'CategoryTabs';

export default CategoryTabs;

import React from 'react';

/**
 * Skeleton loading card — mimics ProductCard layout
 */
const Skeleton = React.memo(() => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-md overflow-hidden">
      {/* Image placeholder */}
      <div className="w-full h-56 bg-gray-200 dark:bg-gray-700 skeleton-pulse" />

      <div className="p-4 space-y-3">
        {/* Category badge */}
        <div className="w-20 h-5 bg-gray-200 dark:bg-gray-700 rounded-full skeleton-pulse" />

        {/* Title */}
        <div className="w-3/4 h-4 bg-gray-200 dark:bg-gray-700 rounded skeleton-pulse" />

        {/* Rating */}
        <div className="w-24 h-4 bg-gray-200 dark:bg-gray-700 rounded skeleton-pulse" />

        {/* Price + Button row */}
        <div className="flex items-center justify-between pt-2">
          <div className="w-16 h-6 bg-gray-200 dark:bg-gray-700 rounded skeleton-pulse" />
          <div className="w-24 h-9 bg-gray-200 dark:bg-gray-700 rounded-xl skeleton-pulse" />
        </div>
      </div>
    </div>
  );
});

Skeleton.displayName = 'Skeleton';

/**
 * Page-level skeleton for lazy-loaded pages
 */
export const PageSkeleton = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        <div className="w-48 h-8 bg-gray-200 dark:bg-gray-700 rounded skeleton-pulse" />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Skeleton;

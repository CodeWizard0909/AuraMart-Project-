import React from 'react';
import { FaStar, FaStarHalfAlt, FaRegStar } from 'react-icons/fa';
import { getRatingStars } from '../utils/helpers';

/**
 * Visual star rating display
 */
const RatingStars = React.memo(({ rate, count }) => {
  const { full, half, empty } = getRatingStars(rate);

  return (
    <div className="flex items-center gap-1">
      <div className="flex text-accent-400">
        {[...Array(full)].map((_, i) => (
          <FaStar key={`full-${i}`} className="w-3.5 h-3.5" />
        ))}
        {half && <FaStarHalfAlt className="w-3.5 h-3.5" />}
        {[...Array(empty)].map((_, i) => (
          <FaRegStar key={`empty-${i}`} className="w-3.5 h-3.5" />
        ))}
      </div>
      {count !== undefined && (
        <span className="text-xs text-gray-500 dark:text-gray-400 ml-1">
          ({count})
        </span>
      )}
    </div>
  );
});

RatingStars.displayName = 'RatingStars';

export default RatingStars;

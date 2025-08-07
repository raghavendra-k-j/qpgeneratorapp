
import React from 'react';

const Spinner: React.FC = () => {
  return (
    <div className="flex items-center justify-center">
      <div className="relative">
        {/* Outer ring */}
        <div className="w-12 h-12 rounded-full border-2 border-neutral-200"></div>
        {/* Spinning ring */}
        <div className="absolute top-0 left-0 w-12 h-12 rounded-full border-2 border-transparent border-t-primary-600 animate-spin"></div>
        {/* Inner dot */}
        <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-primary-600 rounded-full transform -translate-x-1/2 -translate-y-1/2"></div>
      </div>
    </div>
  );
};

export default Spinner;

// components/IncomeExpenseChartSkeletonLoader.jsx
import React from 'react';
import Skeleton from 'react-loading-skeleton';
import 'react-loading-skeleton/dist/skeleton.css';

const IncomeExpenseChartSkeletonLoader = () => {
  return (
    <div className="bg-white rounded-lg shadow-sm p-6 w-full border border-gray-100">
      {/* Chart title */}
      <div className="mb-6">
        <Skeleton 
          width={180} 
          height={24} 
          baseColor="#e0e0e0" 
          highlightColor="#f0f0f0"
        />
      </div>
      
      {/* Horizontal divider */}
      <Skeleton 
        height={1} 
        width="100%" 
        baseColor="#e0e0e0" 
        highlightColor="#f0f0f0" 
        className="mb-6"
      />
      
      {/* Chart placeholder */}
      <div className="relative" style={{ height: "320px" }}>
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 h-full flex flex-col justify-between" style={{ width: "20px" }}>
          {[...Array(7)].map((_, index) => (
            <div key={index} className="flex items-center">
              <Skeleton 
                width={15} 
                height={12} 
                baseColor="#e0e0e0" 
                highlightColor="#f0f0f0"
              />
            </div>
          ))}
        </div>
        
        {/* Chart area */}
        <div className="pl-8 h-full" style={{ display: "grid", gridTemplateRows: "repeat(6, 1fr)" }}>
          {/* Horizontal grid lines */}
          {[...Array(7)].map((_, index) => (
            <div key={index} className="border-t border-gray-100 w-full"></div>
          ))}
          
          {/* Chart content placeholder */}
          <div className="absolute inset-0 mt-6 ml-8">
            <Skeleton 
              height="90%" 
              width="95%" 
              baseColor="#e0e0e0" 
              highlightColor="#f0f0f0" 
              borderRadius={4}
            />
          </div>
        </div>
      </div>
      
      {/* X-axis labels */}
      <div className="mt-2 flex justify-between px-8">
        {[...Array(11)].map((_, index) => (
          <div key={index}>
            <Skeleton 
              width={15} 
              height={12} 
              baseColor="#e0e0e0" 
              highlightColor="#f0f0f0"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default IncomeExpenseChartSkeletonLoader;
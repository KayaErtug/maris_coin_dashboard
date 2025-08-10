// src/pages/daily-tasks-missions/components/CategoryFilter.jsx
import React from 'react';

const CategoryFilter = ({ categories = [], activeCategory = 'Tümü', onChange = () => {} }) => {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.map(cat => (
        <button
          key={cat}
          onClick={() => onChange(cat)}
          className={`px-3 py-1 rounded-full text-sm font-medium transition ${
            activeCategory === cat ? 'bg-primary text-white shadow' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
          }`}
        >
          {cat}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;

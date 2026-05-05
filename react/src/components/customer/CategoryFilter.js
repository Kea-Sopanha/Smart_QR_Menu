import React from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import { filterByCategory } from '../../store/slices/menuSlice';

function CategoryFilter() {
  const dispatch = useAppDispatch();
  const { categories, selectedCategory } = useAppSelector((state) => state.menu);

  const handleCategoryClick = (categoryId) => {
    dispatch(filterByCategory(categoryId === selectedCategory ? null : categoryId));
  };

  return (
    <div
      className="d-flex gap-2 mb-4 overflow-auto pb-2"
      style={{
        borderBottom: '2px solid #ff6b35',
        paddingBottom: '0.5rem',
      }}
    >
      <button
        className={`btn btn-sm ${selectedCategory === null ? 'btn-primary' : 'btn-outline-primary'}`}
        onClick={() => dispatch(filterByCategory(null))}
        style={{
          whiteSpace: 'nowrap',
        }}
      >
        All
      </button>
      {categories.map((category) => (
        <button
          key={category.id}
          className={`btn btn-sm ${
            selectedCategory === category.id ? 'btn-primary' : 'btn-outline-primary'
          }`}
          onClick={() => handleCategoryClick(category.id)}
          style={{
            whiteSpace: 'nowrap',
          }}
        >
          {category.name}
        </button>
      ))}
    </div>
  );
}

export default CategoryFilter;

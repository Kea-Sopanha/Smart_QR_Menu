import React from 'react';
import { useAppDispatch } from '../../store/hooks';
import { addToCart } from '../../store/slices/cartSlice';
import { formatPrice } from '../../utils/helpers';
import ItemCard from './ItemCard';

function MenuGrid({ items }) {
  const dispatch = useAppDispatch();

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
  };

  if (!items || items.length === 0) {
    return (
      <div className="text-center py-5">
        <p className="text-muted">No items available</p>
      </div>
    );
  }

  return (
    <div className="row g-4">
      {items.map((item) => (
        <div key={item.id} className="col-md-6 col-lg-4">
          <ItemCard
            item={item}
            onAddToCart={handleAddToCart}
          />
        </div>
      ))}
    </div>
  );
}

export default MenuGrid;

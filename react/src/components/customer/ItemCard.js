import React from 'react';
import { formatPrice } from '../../utils/helpers';
import { getItemImageUrl } from '../../utils/imageMap';

function ItemCard({ item, onAddToCart }) {
  const imageUrl = getItemImageUrl(item);

  return (
    <div className="card h-100">
      <div
        className="card-img-top"
        style={{
          backgroundColor: '#f0f0f0',
          height: '200px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: '2rem',
        }}
      >
        {imageUrl ? (
          <img
            src={imageUrl}
            alt={item.name}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
            }}
            onError={(e) => {
              // Fallback if image fails to load
              e.target.style.display = 'none';
              e.target.parentElement.innerHTML = '🍽️';
            }}
          />
        ) : (
          <span>🍽️</span>
        )}
      </div>
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{item.name}</h5>
        {item.description && (
          <p className="card-text text-muted small mb-2">{item.description}</p>
        )}
        <div className="mt-auto">
          <div className="d-flex justify-content-between align-items-center mb-3">
            <span className="h5 mb-0 text-primary">{formatPrice(item.price)}</span>
            {!item.is_available && (
              <span className="badge bg-danger">Unavailable</span>
            )}
          </div>
          <button
            className="btn btn-primary w-100 btn-sm"
            onClick={() => onAddToCart(item)}
            disabled={!item.is_available}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ItemCard;

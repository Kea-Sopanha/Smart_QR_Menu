import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  removeFromCart,
  updateQuantity,
  setSpecialRequests,
  setPaymentMethod,
} from '../../store/slices/cartSlice';
import { formatPrice } from '../../utils/helpers';
import { PAYMENT_METHODS } from '../../utils/constants';

function CartSidebar() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { items, totalPrice, specialRequests, paymentMethod } = useAppSelector(
    (state) => state.cart
  );
  const tableId = new URLSearchParams(window.location.search).get('table');

  const handleRemoveItem = (itemId) => {
    dispatch(removeFromCart(itemId));
  };

  const handleQuantityChange = (itemId, quantity) => {
    dispatch(updateQuantity({ id: itemId, quantity }));
  };

  const handleSpecialRequestsChange = (e) => {
    dispatch(setSpecialRequests(e.target.value));
  };

  const handlePaymentMethodChange = (e) => {
    dispatch(setPaymentMethod(e.target.value));
  };

  const handleCheckout = () => {
    if (items.length === 0) {
      alert('Please add items to your cart');
      return;
    }
    navigate('/checkout');
  };

  return (
    <div
      className="bg-light p-4 rounded-lg"
      style={{
        position: 'sticky',
        top: 20,
      }}
    >
      <h5 className="mb-3" style={{ color: '#ff6b35' }}>
        YOUR ORDER
      </h5>

      {items.length === 0 ? (
        <p className="text-muted text-center">No items in cart</p>
      ) : (
        <>
          {/* Cart items */}
          <div className="mb-3" style={{ maxHeight: '300px', overflowY: 'auto' }}>
            {items.map((item) => (
              <div
                key={item.id}
                className="d-flex justify-content-between align-items-start mb-3 pb-3 border-bottom"
              >
                <div className="flex-grow-1">
                  <p className="mb-1 font-weight-bold">{item.name}</p>
                  <p className="mb-2 text-muted small">{formatPrice(item.price)}</p>
                  <div className="d-flex align-items-center gap-2">
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                    >
                      -
                    </button>
                    <span className="px-2">{item.quantity}</span>
                    <button
                      className="btn btn-sm btn-outline-secondary"
                      onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  className="btn btn-sm btn-danger"
                  onClick={() => handleRemoveItem(item.id)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          {/* Total price */}
          <div className="mb-3 pb-3 border-bottom">
            <div className="d-flex justify-content-between">
              <strong>Total:</strong>
              <strong style={{ color: '#ff6b35' }}>
                {formatPrice(totalPrice)}
              </strong>
            </div>
          </div>

          {/* Payment method */}
          <div className="mb-3">
            <label className="form-label">Payment Method</label>
            <select
              className="form-select form-select-sm"
              value={paymentMethod}
              onChange={handlePaymentMethodChange}
            >
              <option value={PAYMENT_METHODS.CASH}>Cash</option>
              <option value={PAYMENT_METHODS.CARD}>Card</option>
              <option value={PAYMENT_METHODS.ONLINE}>Online</option>
            </select>
          </div>

          {/* Special requests */}
          <div className="mb-3">
            <label className="form-label">Request to Chef</label>
            <textarea
              className="form-control form-control-sm"
              placeholder="Add any special requests..."
              rows="3"
              value={specialRequests}
              onChange={handleSpecialRequestsChange}
            />
          </div>

          {/* Checkout button */}
          <button
            className="btn btn-primary w-100"
            onClick={handleCheckout}
          >
            Order
          </button>
        </>
      )}
    </div>
  );
}

export default CartSidebar;

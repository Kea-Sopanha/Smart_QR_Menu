import React, { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  createOrderStart,
  createOrderSuccess,
  createOrderFailed,
} from '../../store/slices/ordersSlice';
import { clearCart } from '../../store/slices/cartSlice';
import { orderAPI } from '../../api/api';
import { formatPrice } from '../../utils/helpers';
import Header from '../../components/customer/Header';

function CheckoutPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const dispatch = useAppDispatch();
  const { items, totalPrice, specialRequests, paymentMethod } = useAppSelector(
    (state) => state.cart
  );
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const tableId = searchParams.get('table') || '1';

  const handleSubmitOrder = async (e) => {
    e.preventDefault();

    if (items.length === 0) {
      setError('Cart is empty');
      return;
    }

    setLoading(true);
    dispatch(createOrderStart());

    try {
      const orderData = {
        table_id: tableId,
        items: items.map((item) => ({
          menu_item_id: item.id,
          quantity: item.quantity,
          unit_price: item.price,
          special_request: item.specialRequest,
        })),
        special_requests: specialRequests,
        payment_method: paymentMethod,
      };

      const response = await orderAPI.createOrder(orderData);
      const order = response.data.data;

      dispatch(createOrderSuccess(order));
      dispatch(clearCart());
      setLoading(false);

      navigate(`/order-status/${order.id}`);
    } catch (err) {
      setLoading(false);
      const errorMessage = err.response?.data?.message || 'Failed to create order';
      setError(errorMessage);
      dispatch(createOrderFailed(errorMessage));
    }
  };

  if (items.length === 0) {
    return (
      <div className="d-flex flex-column min-vh-100">
        <Header />
        <div className="container py-5 flex-grow-1">
          <div className="row justify-content-center">
            <div className="col-md-6">
              <div className="alert alert-warning text-center">
                Your cart is empty. Please add items before checkout.
              </div>
              <button
                className="btn btn-primary w-100"
                onClick={() => navigate('/menu')}
              >
                Back to Menu
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <div className="container py-5 flex-grow-1">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card">
              <div className="card-header">
                <h4 className="mb-0">Order Summary</h4>
              </div>
              <div className="card-body">
                {error && <div className="alert alert-danger">{error}</div>}

                {/* Order Items */}
                <div className="mb-4">
                  <h6 className="mb-3">Items:</h6>
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="d-flex justify-content-between mb-2"
                    >
                      <span>
                        {item.name} x {item.quantity}
                      </span>
                      <span>{formatPrice(item.price * item.quantity)}</span>
                    </div>
                  ))}
                </div>

                {/* Special Requests */}
                {specialRequests && (
                  <div className="mb-4 pb-4 border-bottom">
                    <h6 className="mb-2">Special Requests:</h6>
                    <p className="text-muted">{specialRequests}</p>
                  </div>
                )}

                {/* Payment Method */}
                <div className="mb-4 pb-4 border-bottom">
                  <h6 className="mb-2">Payment Method:</h6>
                  <p className="text-capitalize">{paymentMethod}</p>
                </div>

                {/* Total */}
                <div className="mb-4">
                  <div className="d-flex justify-content-between align-items-center">
                    <h5 className="mb-0">Total:</h5>
                    <h5 className="mb-0" style={{ color: '#ff6b35' }}>
                      {formatPrice(totalPrice)}
                    </h5>
                  </div>
                </div>

                {/* Action Buttons */}
                <form onSubmit={handleSubmitOrder}>
                  <div className="d-grid gap-2">
                    <button
                      type="submit"
                      className="btn btn-primary btn-lg"
                      disabled={loading}
                    >
                      {loading ? 'Processing...' : 'Confirm Order'}
                    </button>
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={() => navigate('/menu')}
                      disabled={loading}
                    >
                      Back to Menu
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckoutPage;

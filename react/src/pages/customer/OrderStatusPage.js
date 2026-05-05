import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  fetchOrderStatusSuccess,
  clearCurrentOrder,
} from '../../store/slices/ordersSlice';
import { orderAPI } from '../../api/api';
import { formatPrice, getStatusColor, getStatusText } from '../../utils/helpers';
import { POLLING_INTERVAL } from '../../utils/constants';
import Header from '../../components/customer/Header';

function OrderStatusPage() {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { currentOrder, orderStatus } = useAppSelector((state) => state.orders);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [pollingInterval, setPollingInterval] = useState(null);

  useEffect(() => {
    const fetchOrderStatus = async () => {
      try {
        setLoading(true);
        const response = await orderAPI.getOrderById(orderId);
        dispatch(fetchOrderStatusSuccess(response.data));
        setLoading(false);
      } catch (err) {
        setError('Failed to load order status');
        setLoading(false);
      }
    };

    fetchOrderStatus();

    // Set up polling for real-time updates
    const interval = setInterval(fetchOrderStatus, POLLING_INTERVAL);
    setPollingInterval(interval);

    return () => {
      if (interval) {
        clearInterval(interval);
      }
    };
  }, [orderId, dispatch]);

  const handleNewOrder = () => {
    dispatch(clearCurrentOrder());
    navigate('/');
  };

  if (loading && !currentOrder) {
    return (
      <div className="d-flex flex-column min-vh-100">
        <Header />
        <div className="container py-5 flex-grow-1">
          <div className="text-center">
            <div className="spinner-border" role="status">
              <span className="visually-hidden">Loading...</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (error && !currentOrder) {
    return (
      <div className="d-flex flex-column min-vh-100">
        <Header />
        <div className="container py-5 flex-grow-1">
          <div className="alert alert-danger text-center">{error}</div>
          <button
            className="btn btn-primary w-100"
            onClick={() => navigate('/')}
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header />
      <div className="container py-5 flex-grow-1">
        <div className="row justify-content-center">
          <div className="col-md-8">
            {error && <div className="alert alert-danger">{error}</div>}

            {currentOrder && (
              <div className="card">
                <div className="card-body">
                  {/* Order Header */}
                  <div className="text-center mb-4 pb-4 border-bottom">
                    <h3>Order {currentOrder.order_number}</h3>
                    <p className="text-muted">Table {currentOrder.table?.table_number}</p>
                  </div>

                  {/* Status Progress */}
                  <div className="mb-4">
                    <h5 className="mb-3">Order Status</h5>
                    <div className="row">
                      <div className="col-12">
                        <div
                          className="d-flex justify-content-between mb-3"
                          style={{ position: 'relative' }}
                        >
                          {[
                            'pending',
                            'confirmed',
                            'preparing',
                            'ready',
                            'completed',
                          ].map((status, index) => (
                            <div
                              key={status}
                              className="text-center"
                              style={{ flex: 1 }}
                            >
                              <div
                                className="rounded-circle d-flex align-items-center justify-content-center mx-auto mb-2"
                                style={{
                                  width: '40px',
                                  height: '40px',
                                  backgroundColor:
                                    currentOrder.status === status ||
                                    ['pending', 'confirmed', 'preparing', 'ready', 'completed'].indexOf(
                                      currentOrder.status
                                    ) >= index
                                      ? getStatusColor(status)
                                      : '#e0e0e0',
                                  color: 'white',
                                  fontWeight: 'bold',
                                }}
                              >
                                {index + 1}
                              </div>
                              <small className="text-muted">
                                {getStatusText(status)}
                              </small>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Order Items */}
                  <div className="mb-4 pb-4 border-top">
                    <h5 className="mb-3 mt-3">Order Items</h5>
                    {currentOrder.items?.map((item) => (
                      <div
                        key={item.id}
                        className="d-flex justify-content-between mb-2"
                      >
                        <span>
                          {item.menu_item?.name} x {item.quantity}
                        </span>
                        <span>{formatPrice(item.total_price)}</span>
                      </div>
                    ))}
                  </div>

                  {/* Special Requests */}
                  {currentOrder.special_requests && (
                    <div className="mb-4 pb-4 border-top">
                      <h5 className="mb-2 mt-3">Special Requests</h5>
                      <p className="text-muted">{currentOrder.special_requests}</p>
                    </div>
                  )}

                  {/* Total */}
                  <div className="mb-4 pb-4 border-top">
                    <div className="d-flex justify-content-between mt-3">
                      <h5>Total:</h5>
                      <h5 style={{ color: '#ff6b35' }}>
                        {formatPrice(currentOrder.total_price)}
                      </h5>
                    </div>
                  </div>

                  {/* Action */}
                  {currentOrder.status === 'completed' && (
                    <button
                      className="btn btn-primary w-100"
                      onClick={handleNewOrder}
                    >
                      Place New Order
                    </button>
                  )}
                  {currentOrder.status !== 'completed' && (
                    <p className="text-muted text-center">
                      Status updates automatically...
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderStatusPage;

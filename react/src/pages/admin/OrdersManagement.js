import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  fetchAdminOrdersStart,
  fetchAdminOrdersSuccess,
  fetchAdminOrdersFailed,
} from '../../store/slices/adminSlice';
import { orderAPI } from '../../api/api';
import { formatPrice, getStatusText, getStatusColor } from '../../utils/helpers';
import { ORDER_STATUS } from '../../utils/constants';

function OrdersManagement() {
  const dispatch = useAppDispatch();
  const { adminOrders, loading } = useAppSelector((state) => state.admin);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [newStatus, setNewStatus] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      dispatch(fetchAdminOrdersStart());
      try {
        const response = await orderAPI.getOrders();
        dispatch(fetchAdminOrdersSuccess(response.data));
      } catch (error) {
        dispatch(fetchAdminOrdersFailed(error.message));
      }
    };

    fetchOrders();
    const interval = setInterval(fetchOrders, 3000);
    return () => clearInterval(interval);
  }, [dispatch]);

  const handleStatusUpdate = async (orderId, status) => {
    try {
      await orderAPI.updateOrderStatus(orderId, status);
      const response = await orderAPI.getOrders();
      dispatch(fetchAdminOrdersSuccess(response.data));
      setNewStatus('');
    } catch (error) {
      console.error('Failed to update order status:', error);
    }
  };

  return (
    <div className="container-fluid py-4">
      <h2 className="mb-4">Orders Management</h2>

      <div className="row">
        {/* Orders Table */}
        <div className={selectedOrder ? 'col-lg-8' : 'col-12'}>
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">All Orders</h5>
            </div>
            <div className="card-body">
              {loading ? (
                <div className="text-center">
                  <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : adminOrders.length === 0 ? (
                <p className="text-muted text-center">No orders found</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover">
                    <thead>
                      <tr>
                        <th>Order Number</th>
                        <th>Table</th>
                        <th>Total</th>
                        <th>Status</th>
                        <th>Created</th>
                        <th>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {adminOrders.map((order) => (
                        <tr key={order.id}>
                          <td>
                            <strong>{order.order_number}</strong>
                          </td>
                          <td>{order.table?.table_number}</td>
                          <td>{formatPrice(order.total_price)}</td>
                          <td>
                            <span
                              className="badge"
                              style={{
                                backgroundColor: getStatusColor(order.status),
                                color: 'white',
                              }}
                            >
                              {getStatusText(order.status)}
                            </span>
                          </td>
                          <td>
                            {new Date(order.created_at).toLocaleString()}
                          </td>
                          <td>
                            <button
                              className="btn btn-sm btn-primary"
                              onClick={() => {
                                setSelectedOrder(order);
                                setNewStatus(order.status);
                              }}
                            >
                              View
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Order Details */}
        {selectedOrder && (
          <div className="col-lg-4">
            <div className="card">
              <div className="card-header">
                <div className="d-flex justify-content-between align-items-center">
                  <h5 className="mb-0">Order Details</h5>
                  <button
                    className="btn-close"
                    onClick={() => setSelectedOrder(null)}
                  ></button>
                </div>
              </div>
              <div className="card-body">
                <div className="mb-3">
                  <strong>Order Number:</strong>
                  <p>{selectedOrder.order_number}</p>
                </div>

                <div className="mb-3">
                  <strong>Table:</strong>
                  <p>{selectedOrder.table?.table_number}</p>
                </div>

                <div className="mb-3">
                  <strong>Items:</strong>
                  <ul className="list-unstyled">
                    {selectedOrder.items?.map((item) => (
                      <li key={item.id}>
                        {item.menu_item?.name} x {item.quantity} = {formatPrice(item.total_price)}
                        {item.special_request && (
                          <div className="small text-muted">
                            Note: {item.special_request}
                          </div>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-3">
                  <strong>Total:</strong>
                  <p style={{ color: '#ff6b35', fontSize: '1.25rem' }}>
                    {formatPrice(selectedOrder.total_price)}
                  </p>
                </div>

                {selectedOrder.special_requests && (
                  <div className="mb-3">
                    <strong>Special Requests:</strong>
                    <p className="text-muted">{selectedOrder.special_requests}</p>
                  </div>
                )}

                <div className="mb-3">
                  <strong>Payment Method:</strong>
                  <p className="text-capitalize">{selectedOrder.payment_method}</p>
                </div>

                <div className="mb-3">
                  <strong>Current Status:</strong>
                  <p>
                    <span
                      className="badge"
                      style={{
                        backgroundColor: getStatusColor(selectedOrder.status),
                        color: 'white',
                      }}
                    >
                      {getStatusText(selectedOrder.status)}
                    </span>
                  </p>
                </div>

                <div className="mb-3">
                  <label className="form-label">Update Status</label>
                  <select
                    className="form-select"
                    value={newStatus}
                    onChange={(e) => setNewStatus(e.target.value)}
                  >
                    <option value={ORDER_STATUS.PENDING}>Pending</option>
                    <option value={ORDER_STATUS.CONFIRMED}>Confirmed</option>
                    <option value={ORDER_STATUS.PREPARING}>Preparing</option>
                    <option value={ORDER_STATUS.READY}>Ready</option>
                    <option value={ORDER_STATUS.COMPLETED}>Completed</option>
                    <option value={ORDER_STATUS.CANCELLED}>Cancelled</option>
                  </select>
                </div>

                <button
                  className="btn btn-primary w-100"
                  onClick={() => handleStatusUpdate(selectedOrder.id, newStatus)}
                  disabled={newStatus === selectedOrder.status}
                >
                  Update Status
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default OrdersManagement;

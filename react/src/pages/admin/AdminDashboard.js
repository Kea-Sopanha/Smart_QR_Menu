import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  fetchAdminOrdersStart,
  fetchAdminOrdersSuccess,
  fetchAdminOrdersFailed,
} from '../../store/slices/adminSlice';
import { orderAPI } from '../../api/api';
import { formatPrice, getStatusText, getStatusColor } from '../../utils/helpers';

function AdminDashboard() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { adminOrders, loading } = useAppSelector((state) => state.admin);
  const { user } = useAppSelector((state) => state.auth);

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
    const interval = setInterval(fetchOrders, 5000); // Refresh every 5 seconds

    return () => clearInterval(interval);
  }, [dispatch]);

  const activeOrders = adminOrders.filter(
    (order) =>
      order.status !== 'completed' && order.status !== 'cancelled'
  );

  return (
    <div className="container-fluid py-4">
      <div className="row mb-4">
        <div className="col-md-6">
          <h2>Admin Dashboard</h2>
          <p className="text-muted">Welcome, {user?.name}</p>
        </div>
        <div className="col-md-6 text-end">
          <button
            className="btn btn-secondary me-2"
            onClick={() => navigate('/admin/orders')}
          >
            View All Orders
          </button>
          <button
            className="btn btn-outline-secondary me-2"
            onClick={() => navigate('/admin/menu')}
          >
            Menu Management
          </button>
          <button
            className="btn btn-outline-secondary"
            onClick={() => navigate('/admin/tables')}
          >
            Table Management
          </button>
        </div>
      </div>

      {/* Stats */}
      <div className="row mb-4">
        <div className="col-md-3">
          <div className="card">
            <div className="card-body">
              <h6 className="card-title text-muted">Active Orders</h6>
              <h3 style={{ color: '#ff6b35' }}>{activeOrders.length}</h3>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card">
            <div className="card-body">
              <h6 className="card-title text-muted">Total Orders</h6>
              <h3 style={{ color: '#ff6b35' }}>{adminOrders.length}</h3>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card">
            <div className="card-body">
              <h6 className="card-title text-muted">Today's Revenue</h6>
              <h3 style={{ color: '#ff6b35' }}>
                {formatPrice(
                  adminOrders
                    .filter(
                      (o) =>
                        new Date(o.created_at).toDateString() ===
                        new Date().toDateString()
                    )
                    .reduce((sum, o) => sum + parseFloat(o.total_price), 0)
                )}
              </h3>
            </div>
          </div>
        </div>
        <div className="col-md-3">
          <div className="card">
            <div className="card-body">
              <h6 className="card-title text-muted">Total Revenue</h6>
              <h3 style={{ color: '#ff6b35' }}>
                {formatPrice(
                  adminOrders.reduce((sum, o) => sum + parseFloat(o.total_price), 0)
                )}
              </h3>
            </div>
          </div>
        </div>
      </div>

      {/* Active Orders Table */}
      <div className="card">
        <div className="card-header">
          <h5 className="mb-0">Active Orders</h5>
        </div>
        <div className="card-body">
          {loading ? (
            <div className="text-center">
              <div className="spinner-border" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>
          ) : activeOrders.length === 0 ? (
            <p className="text-muted text-center">No active orders</p>
          ) : (
            <div className="table-responsive">
              <table className="table">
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
                  {activeOrders.map((order) => (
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
                        {new Date(order.created_at).toLocaleTimeString()}
                      </td>
                      <td>
                        <button
                          className="btn btn-sm btn-primary"
                          onClick={() => navigate('/admin/orders')}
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
  );
}

export default AdminDashboard;

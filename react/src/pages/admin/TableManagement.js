import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  fetchAdminTablesStart,
  fetchAdminTablesSuccess,
  fetchAdminTablesFailed,
} from '../../store/slices/adminSlice';
import { tableAPI } from '../../api/api';
import { getTableStatusColor } from '../../utils/helpers';
import { TABLE_STATUS } from '../../utils/constants';

function TableManagement() {
  const dispatch = useAppDispatch();
  const { adminTables, loading } = useAppSelector((state) => state.admin);
  const [formData, setFormData] = useState({
    table_number: '',
    capacity: '4',
  });
  const [selectedTable, setSelectedTable] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [showQRModal, setShowQRModal] = useState(false);
  const [qrCode, setQRCode] = useState(null);

  useEffect(() => {
    const fetchTables = async () => {
      dispatch(fetchAdminTablesStart());
      try {
        const response = await tableAPI.getTables();
        dispatch(fetchAdminTablesSuccess(response.data));
      } catch (error) {
        dispatch(fetchAdminTablesFailed(error.message));
      }
    };

    fetchTables();
  }, [dispatch]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.table_number || !formData.capacity) {
      alert('Please fill in all fields');
      return;
    }

    try {
      if (isEditing && selectedTable) {
        await tableAPI.updateTable(selectedTable.id, formData);
      } else {
        const response = await tableAPI.createTable(formData);
        await tableAPI.generateQrCode(response.data.data.id);
      }

      const response = await tableAPI.getTables();
      dispatch(fetchAdminTablesSuccess(response.data));

      setFormData({
        table_number: '',
        capacity: '4',
      });
      setSelectedTable(null);
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to save table:', error);
      alert('Failed to save table');
    }
  };

  const handleEdit = (table) => {
    setSelectedTable(table);
    setFormData({
      table_number: table.table_number,
      capacity: table.capacity,
    });
    setIsEditing(true);
  };

  const handleDelete = async (tableId) => {
    if (window.confirm('Are you sure you want to delete this table?')) {
      try {
        await tableAPI.deleteTable(tableId);
        const response = await tableAPI.getTables();
        dispatch(fetchAdminTablesSuccess(response.data));
      } catch (error) {
        console.error('Failed to delete table:', error);
        alert('Failed to delete table');
      }
    }
  };

  const handleViewQR = async (tableId) => {
    try {
      const response = await tableAPI.getQrCode(tableId);
      setQRCode(response.data);
      setShowQRModal(true);
    } catch (error) {
      console.error('Failed to get QR code:', error);
      alert('Failed to generate QR code');
    }
  };

  const handleCancel = () => {
    setFormData({
      table_number: '',
      capacity: '4',
    });
    setSelectedTable(null);
    setIsEditing(false);
  };

  const handleUpdateStatus = async (tableId, status) => {
    try {
      await tableAPI.updateTableStatus(tableId, status);
      const response = await tableAPI.getTables();
      dispatch(fetchAdminTablesSuccess(response.data));
    } catch (error) {
      console.error('Failed to update table status:', error);
    }
  };

  return (
    <div className="container-fluid py-4">
      <h2 className="mb-4">Table Management</h2>

      <div className="row">
        {/* Form */}
        <div className="col-md-4">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">
                {isEditing ? 'Edit Table' : 'Add New Table'}
              </h5>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Table Number *</label>
                  <input
                    type="text"
                    className="form-control"
                    name="table_number"
                    value={formData.table_number}
                    onChange={handleInputChange}
                    placeholder="e.g., T1, T2..."
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Capacity *</label>
                  <input
                    type="number"
                    className="form-control"
                    name="capacity"
                    min="1"
                    value={formData.capacity}
                    onChange={handleInputChange}
                  />
                </div>

                <div className="d-grid gap-2">
                  <button type="submit" className="btn btn-primary">
                    {isEditing ? 'Update Table' : 'Add Table'}
                  </button>
                  {isEditing && (
                    <button
                      type="button"
                      className="btn btn-secondary"
                      onClick={handleCancel}
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Tables List */}
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Tables</h5>
            </div>
            <div className="card-body">
              {loading ? (
                <div className="text-center">
                  <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : adminTables.length === 0 ? (
                <p className="text-muted text-center">No tables found</p>
              ) : (
                <div className="row">
                  {adminTables.map((table) => (
                    <div key={table.id} className="col-md-6 mb-3">
                      <div className="card">
                        <div className="card-body">
                          <div className="d-flex justify-content-between align-items-start mb-2">
                            <div>
                              <h6 className="card-title mb-1">
                                {table.table_number}
                              </h6>
                              <p className="text-muted small mb-0">
                                Capacity: {table.capacity}
                              </p>
                            </div>
                            <span
                              className="badge"
                              style={{
                                backgroundColor: getTableStatusColor(
                                  table.status
                                ),
                                color: 'white',
                              }}
                            >
                              {table.status}
                            </span>
                          </div>

                          <div className="mb-3">
                            <select
                              className="form-select form-select-sm"
                              value={table.status}
                              onChange={(e) =>
                                handleUpdateStatus(table.id, e.target.value)
                              }
                            >
                              <option value={TABLE_STATUS.AVAILABLE}>
                                Available
                              </option>
                              <option value={TABLE_STATUS.OCCUPIED}>
                                Occupied
                              </option>
                              <option value={TABLE_STATUS.RESERVED}>
                                Reserved
                              </option>
                            </select>
                          </div>

                          <div className="d-grid gap-2">
                            <button
                              className="btn btn-sm btn-secondary"
                              onClick={() => handleViewQR(table.id)}
                            >
                              View QR
                            </button>
                            <button
                              className="btn btn-sm btn-primary"
                              onClick={() => handleEdit(table)}
                            >
                              Edit
                            </button>
                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() => handleDelete(table.id)}
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* QR Code Modal */}
      {showQRModal && qrCode && (
        <div
          className="modal d-block"
          style={{
            backgroundColor: 'rgba(0, 0, 0, 0.5)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 1050,
          }}
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  QR Code - {qrCode.table_number}
                </h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setShowQRModal(false)}
                ></button>
              </div>
              <div className="modal-body text-center">
                <div
                  dangerouslySetInnerHTML={{ __html: qrCode.qr_code }}
                ></div>
                <p className="mt-3 text-muted">
                  {qrCode.table_number} - Scan to view menu
                </p>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => setShowQRModal(false)}
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default TableManagement;

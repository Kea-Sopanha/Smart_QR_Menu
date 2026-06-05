import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  fetchAdminMenuItemsStart,
  fetchAdminMenuItemsSuccess,
  fetchAdminMenuItemsFailed,
} from '../../store/slices/adminSlice';
import { menuAPI } from '../../api/api';
import { formatPrice } from '../../utils/helpers';
import { CATEGORIES } from '../../utils/constants';

function MenuManagement() {
  const dispatch = useAppDispatch();
  const { adminMenuItems, loading } = useAppSelector((state) => state.admin);
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: '',
    category_id: '1',
    image_url: '',
    is_available: true,
  });
  const [selectedItem, setSelectedItem] = useState(null);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      dispatch(fetchAdminMenuItemsStart());
      try {
        const [categoriesRes, itemsRes] = await Promise.all([
          menuAPI.getCategories(),
          menuAPI.getMenuItems(),
        ]);
        setCategories(categoriesRes.data);
        dispatch(fetchAdminMenuItemsSuccess(itemsRes.data));
      } catch (error) {
        dispatch(fetchAdminMenuItemsFailed(error.message));
      }
    };

    fetchData();
  }, [dispatch]);

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.price || !formData.category_id) {
      alert('Please fill in required fields');
      return;
    }

    try {
      if (isEditing && selectedItem) {
        await menuAPI.updateMenuItem(selectedItem.id, formData);
      } else {
        await menuAPI.createMenuItem(formData);
      }

      const response = await menuAPI.getMenuItems();
      dispatch(fetchAdminMenuItemsSuccess(response.data));

      setFormData({
        name: '',
        description: '',
        price: '',
        category_id: '1',
        image_url: '',
        is_available: true,
      });
      setSelectedItem(null);
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to save menu item:', error);
      alert('Failed to save menu item');
    }
  };

  const handleEdit = (item) => {
    setSelectedItem(item);
    setFormData({
      name: item.name,
      description: item.description || '',
      price: item.price,
      category_id: item.category_id,
      image_url: item.image_url || '',
      is_available: item.is_available,
    });
    setIsEditing(true);
  };

  const handleDelete = async (itemId) => {
    if (window.confirm('Are you sure you want to delete this item?')) {
      try {
        await menuAPI.deleteMenuItem(itemId);
        const response = await menuAPI.getMenuItems();
        dispatch(fetchAdminMenuItemsSuccess(response.data));
      } catch (error) {
        console.error('Failed to delete menu item:', error);
        alert('Failed to delete menu item');
      }
    }
  };

  const handleToggleAvailability = async (itemId) => {
    try {
      await menuAPI.toggleAvailability(itemId);
      const response = await menuAPI.getMenuItems();
      dispatch(fetchAdminMenuItemsSuccess(response.data));
    } catch (error) {
      console.error('Failed to toggle availability:', error);
    }
  };

  const handleCancel = () => {
    setFormData({
      name: '',
      description: '',
      price: '',
      category_id: '1',
      image_url: '',
      is_available: true,
    });
    setSelectedItem(null);
    setIsEditing(false);
  };

  return (
    <div className="container-fluid py-4">
      <h2 className="mb-4">Menu Management</h2>

      <div className="row">
        {/* Form */}
        <div className="col-md-4">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">
                {isEditing ? 'Edit Item' : 'Add New Item'}
              </h5>
            </div>
            <div className="card-body">
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label">Item Name *</label>
                  <input
                    type="text"
                    className="form-control"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="e.g., Grilled Steak"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Category *</label>
                  <select
                    className="form-select"
                    name="category_id"
                    value={formData.category_id}
                    onChange={handleInputChange}
                  >
                    {categories.map((cat) => (
                      <option key={cat.id} value={cat.id}>
                        {cat.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="mb-3">
                  <label className="form-label">Price *</label>
                  <input
                    type="number"
                    className="form-control"
                    name="price"
                    step="0.01"
                    value={formData.price}
                    onChange={handleInputChange}
                    placeholder="0.00"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    name="description"
                    rows="3"
                    value={formData.description}
                    onChange={handleInputChange}
                    placeholder="Item description"
                  ></textarea>
                </div>

                <div className="mb-3">
                  <label className="form-label">Image URL (optional)</label>
                  <input
                    type="text"
                    className="form-control"
                    name="image_url"
                    value={formData.image_url}
                    onChange={handleInputChange}
                    placeholder="Leave blank to use category image"
                  />
                </div>

                <div className="mb-3 form-check">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id="isAvailable"
                    name="is_available"
                    checked={formData.is_available}
                    onChange={handleInputChange}
                  />
                  <label className="form-check-label" htmlFor="isAvailable">
                    Available
                  </label>
                </div>

                <div className="d-grid gap-2">
                  <button type="submit" className="btn btn-primary">
                    {isEditing ? 'Update Item' : 'Add Item'}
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

        {/* Items List */}
        <div className="col-md-8">
          <div className="card">
            <div className="card-header">
              <h5 className="mb-0">Menu Items</h5>
            </div>
            <div className="card-body">
              {loading ? (
                <div className="text-center">
                  <div className="spinner-border" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : adminMenuItems.length === 0 ? (
                <p className="text-muted text-center">No menu items found</p>
              ) : (
                <div className="table-responsive">
                  <table className="table">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Price</th>
                        <th>Available</th>
                        <th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {adminMenuItems.map((item) => (
                        <tr key={item.id}>
                          <td>
                            <strong>{item.name}</strong>
                            {item.description && (
                              <div className="small text-muted">
                                {item.description}
                              </div>
                            )}
                          </td>
                          <td>{item.category?.name}</td>
                          <td>{formatPrice(item.price)}</td>
                          <td>
                            <button
                              className={`btn btn-sm ${
                                item.is_available
                                  ? 'btn-success'
                                  : 'btn-secondary'
                              }`}
                              onClick={() =>
                                handleToggleAvailability(item.id)
                              }
                            >
                              {item.is_available ? 'Available' : 'Unavailable'}
                            </button>
                          </td>
                          <td>
                            <button
                              className="btn btn-sm btn-primary me-2"
                              onClick={() => handleEdit(item)}
                            >
                              Edit
                            </button>
                            <button
                              className="btn btn-sm btn-danger"
                              onClick={() => handleDelete(item.id)}
                            >
                              Delete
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
      </div>
    </div>
  );
}

export default MenuManagement;

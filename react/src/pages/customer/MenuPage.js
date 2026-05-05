import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../../store/hooks';
import {
  fetchCategoriesStart,
  fetchCategoriesSuccess,
  fetchCategoriesFailed,
  fetchMenuItemsStart,
  fetchMenuItemsSuccess,
  fetchMenuItemsFailed,
} from '../../store/slices/menuSlice';
import { menuAPI } from '../../api/api';
import Header from '../../components/customer/Header';
import CategoryFilter from '../../components/customer/CategoryFilter';
import MenuGrid from '../../components/customer/MenuGrid';
import CartSidebar from '../../components/customer/CartSidebar';

function MenuPage() {
  const [searchParams] = useSearchParams();
  const dispatch = useAppDispatch();
  const { filteredMenuItems, loading, error } = useAppSelector((state) => state.menu);
  const tableId = searchParams.get('table');

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch categories
        dispatch(fetchCategoriesStart());
        const categoriesRes = await menuAPI.getCategories();
        dispatch(fetchCategoriesSuccess(categoriesRes.data));

        // Fetch menu items
        dispatch(fetchMenuItemsStart());
        const itemsRes = await menuAPI.getMenuItems();
        dispatch(fetchMenuItemsSuccess(itemsRes.data));
      } catch (err) {
        dispatch(fetchMenuItemsFailed(err.message));
      }
    };

    fetchData();
  }, [dispatch]);

  return (
    <div className="d-flex flex-column min-vh-100">
      <Header tableNumber={tableId} />
      <div className="container-fluid py-4 flex-grow-1">
        <div className="row">
          {/* Menu Content */}
          <div className="col-lg-8">
            {error && <div className="alert alert-danger">{error}</div>}

            {loading ? (
              <div className="text-center py-5">
                <div className="spinner-border" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>
              </div>
            ) : (
              <>
                <CategoryFilter />
                <MenuGrid items={filteredMenuItems} />
              </>
            )}
          </div>

          {/* Cart Sidebar */}
          <div className="col-lg-4">
            <CartSidebar />
          </div>
        </div>
      </div>
    </div>
  );
}

export default MenuPage;

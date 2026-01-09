import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { getProduct, createProduct, updateProduct, reset } from '../store/slices/productSlice';
import './ProductForm.css';

const ProductForm = () => {
  const [formData, setFormData] = useState({
    title: '',
    brand: '',
    category: '',
    price: '',
    stock: '',
    description: '',
  });

  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const { product, isLoading, isError, isSuccess, message } = useSelector(
    (state) => state.products
  );

  const isEditing = Boolean(id);

  useEffect(() => {
    if (isEditing) {
      dispatch(getProduct(id));
    }

    return () => {
      dispatch(reset());
    };
  }, [dispatch, isEditing, id]);

  useEffect(() => {
    if (isEditing && product) {
      setFormData({
        title: product.title || '',
        brand: product.brand || '',
        category: product.category || '',
        price: product.price || '',
        stock: product.stock || '',
        description: product.description || '',
      });
    }
  }, [product, isEditing]);

  useEffect(() => {
    if (isSuccess) {
      navigate('/products');
    }
  }, [isSuccess, navigate]);

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.type === 'number' ? parseFloat(e.target.value) || '' : e.target.value,
    }));
  };

  const onSubmit = (e) => {
    e.preventDefault();

    const productData = {
      ...formData,
      price: parseFloat(formData.price),
      stock: parseInt(formData.stock),
    };

    if (isEditing) {
      dispatch(updateProduct({ id, productData }));
    } else {
      dispatch(createProduct(productData));
    }
  };

  const handleCancel = () => {
    navigate('/products');
  };

  if (isLoading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="product-form-container">
      <div className="form-header">
        <h1>{isEditing ? 'Edit Product' : 'Add New Product'}</h1>
        <button onClick={handleCancel} className="btn btn-secondary">
          Back to Products
        </button>
      </div>

      {isError && <div className="error-message">{message}</div>}

      <div className="form-card">
        <form onSubmit={onSubmit}>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="title">Product Title *</label>
              <input
                type="text"
                id="title"
                name="title"
                value={formData.title}
                onChange={onChange}
                placeholder="Enter product title"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="brand">Brand *</label>
              <input
                type="text"
                id="brand"
                name="brand"
                value={formData.brand}
                onChange={onChange}
                placeholder="Enter brand name"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Category *</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={onChange}
                required
              >
                <option value="">Select category</option>
                <option value="smartphones">Smartphones</option>
                <option value="laptops">Laptops</option>
                <option value="fragrances">Fragrances</option>
                <option value="skincare">Skincare</option>
                <option value="groceries">Groceries</option>
                <option value="home-decoration">Home Decoration</option>
                <option value="furniture">Furniture</option>
                <option value="tops">Tops</option>
                <option value="womens-dresses">Women's Dresses</option>
                <option value="womens-shoes">Women's Shoes</option>
                <option value="mens-shirts">Men's Shirts</option>
                <option value="mens-shoes">Men's Shoes</option>
                <option value="mens-watches">Men's Watches</option>
                <option value="womens-watches">Women's Watches</option>
                <option value="womens-bags">Women's Bags</option>
                <option value="womens-jewellery">Women's Jewellery</option>
                <option value="sunglasses">Sunglasses</option>
                <option value="automotive">Automotive</option>
                <option value="motorcycle">Motorcycle</option>
                <option value="lighting">Lighting</option>
              </select>
            </div>
            <div className="form-group">
              <label htmlFor="price">Price ($) *</label>
              <input
                type="number"
                id="price"
                name="price"
                value={formData.price}
                onChange={onChange}
                placeholder="Enter price"
                step="0.01"
                min="0"
                required
              />
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="stock">Stock Quantity *</label>
              <input
                type="number"
                id="stock"
                name="stock"
                value={formData.stock}
                onChange={onChange}
                placeholder="Enter stock quantity"
                min="0"
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="description">Description</label>
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={onChange}
              placeholder="Enter product description"
              rows="4"
            />
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary">
              {isEditing ? 'Update Product' : 'Create Product'}
            </button>
            <button type="button" onClick={handleCancel} className="btn btn-secondary">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;

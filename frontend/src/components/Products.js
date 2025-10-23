import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';

const Products = () => {
  const { categoryId } = useParams();
  const [products, setProducts] = useState([]);
  const [categoryName, setCategoryName] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    axios.get(`http://localhost:5000/api/categories/${categoryId}/products`)
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));

    axios.get(`http://localhost:5000/api/categories/${categoryId}`)
      .then(res => setCategoryName(res.data.name))
      .catch(err => console.error(err));
  }, [categoryId]);

  const addToCart = async (productId) => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('Please login to add to cart');
      navigate('/login');
      return;
    }
    try {
      await axios.post('http://localhost:5000/api/cart', { productId, quantity: 1 }, { headers: { Authorization: `Bearer ${token}` } });
      alert('Added to cart');
    } catch (err) {
      alert('Failed to add to cart');
    }
  };

  return (
    <div className="container mt-5">
      <h2>Products in {categoryName}</h2>
      <div className="row">
        {products.map(prod => (
          <div key={prod._id} className="col-md-4 mb-4">
            <div className="card h-100">
              <div className="card-body d-flex flex-column">
                <h5 className="card-title">{prod.name}</h5>
                <p className="card-text">{prod.description}</p>
                <p className="card-text fw-bold">${prod.price.toFixed(2)}</p>
                <button className="btn btn-success mt-auto" onClick={() => addToCart(prod._id)}>Add to Cart</button>
              </div>
            </div>
          </div>
        ))}
      </div>
      {products.length === 0 && <p>No products available in this category.</p>}
    </div>
  );
};

export default Products;

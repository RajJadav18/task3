import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api/axios.js";
import { useCart } from "../context/CartContext.jsx";
import Loader from "../components/Loader.jsx";

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/products/${id}`);
        setProduct(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) return <Loader label="Loading product..." />;
  if (!product)
    return <div className="text-center py-20 text-gray-500">Product not found.</div>;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/" className="text-primary-600 text-sm font-medium hover:underline">
        &larr; Back to products
      </Link>

      <div className="grid md:grid-cols-2 gap-8 mt-4">
        <div className="card overflow-hidden aspect-square">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
        </div>

        <div>
          <span className="text-xs font-medium text-primary-600 uppercase tracking-wide">
            {product.category}
          </span>
          <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mt-1">{product.name}</h1>
          <p className="text-3xl font-bold text-gray-900 mt-4">${product.price.toFixed(2)}</p>
          <p className="text-gray-600 mt-4 leading-relaxed">{product.description}</p>

          <div className="mt-4">
            {product.countInStock > 0 ? (
              <span className="text-green-600 text-sm font-medium">
                In Stock ({product.countInStock} available)
              </span>
            ) : (
              <span className="text-red-500 text-sm font-medium">Out of Stock</span>
            )}
          </div>

          {product.countInStock > 0 && (
            <div className="flex items-center gap-4 mt-6">
              <select
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                className="input-field w-24"
              >
                {[...Array(Math.min(product.countInStock, 10)).keys()].map((x) => (
                  <option key={x + 1} value={x + 1}>
                    {x + 1}
                  </option>
                ))}
              </select>
              <button onClick={() => addToCart(product._id, qty)} className="btn-primary flex-1 md:flex-none md:px-8">
                Add to Cart
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;

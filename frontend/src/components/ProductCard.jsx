import React from "react";
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";

const ProductCard = ({ product }) => {
  const { addToCart, loading } = useCart();

  return (
    <div className="card overflow-hidden flex flex-col hover:shadow-md transition-shadow">
      <Link to={`/product/${product._id}`} className="block aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.src = "https://via.placeholder.com/400x400?text=No+Image";
          }}
        />
      </Link>
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs font-medium text-primary-600 uppercase tracking-wide">
          {product.category}
        </span>
        <Link to={`/product/${product._id}`}>
          <h3 className="font-semibold text-gray-800 mt-1 line-clamp-1 hover:text-primary-600">
            {product.name}
          </h3>
        </Link>
        <p className="text-gray-500 text-sm mt-1 line-clamp-2 flex-1">{product.description}</p>
        <div className="flex items-center justify-between mt-3">
          <span className="text-lg font-bold text-gray-900">${product.price.toFixed(2)}</span>
          {product.countInStock === 0 ? (
            <span className="text-xs text-red-500 font-medium">Out of stock</span>
          ) : (
            <button
              onClick={() => addToCart(product._id, 1)}
              disabled={loading}
              className="btn-primary text-sm py-1.5 px-3"
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductCard;

import React, { createContext, useState, useContext, useEffect, useCallback } from "react";
import api from "../api/axios.js";
import toast from "react-hot-toast";
import { useAuth } from "./AuthContext.jsx";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const { userInfo } = useAuth();
  const [cart, setCart] = useState({ items: [] });
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!userInfo) {
      setCart({ items: [] });
      return;
    }
    try {
      const { data } = await api.get("/cart");
      setCart(data);
    } catch (error) {
      console.error(error);
    }
  }, [userInfo]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = async (productId, qty = 1) => {
    if (!userInfo) {
      toast.error("Please login to add items to your cart");
      return false;
    }
    setLoading(true);
    try {
      const { data } = await api.post("/cart", { productId, qty });
      setCart(data);
      toast.success("Added to cart");
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not add to cart");
      return false;
    } finally {
      setLoading(false);
    }
  };

  const updateQty = async (productId, qty) => {
    try {
      const { data } = await api.put(`/cart/${productId}`, { qty });
      setCart(data);
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not update quantity");
    }
  };

  const removeFromCart = async (productId) => {
    try {
      const { data } = await api.delete(`/cart/${productId}`);
      setCart(data);
      toast.success("Item removed from cart");
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not remove item");
    }
  };

  const clearCart = async () => {
    try {
      await api.delete("/cart");
      setCart({ items: [] });
    } catch (error) {
      console.error(error);
    }
  };

  const cartCount = cart.items?.reduce((sum, item) => sum + item.qty, 0) || 0;
  const cartTotal = cart.items?.reduce((sum, item) => sum + item.qty * item.price, 0) || 0;

  return (
    <CartContext.Provider
      value={{ cart, loading, addToCart, updateQty, removeFromCart, clearCart, cartCount, cartTotal, fetchCart }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import api from "../api/axios.js";
import toast from "react-hot-toast";

const Checkout = () => {
  const { cart, cartTotal, fetchCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
    phone: "",
  });
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [placing, setPlacing] = useState(false);

  const shipping = cartTotal > 100 || cartTotal === 0 ? 0 : 10;
  const total = cartTotal + shipping;

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    if (!cart.items || cart.items.length === 0) {
      toast.error("Your cart is empty");
      return;
    }
    setPlacing(true);
    try {
      const { data } = await api.post("/orders", { shippingAddress: form, paymentMethod });
      toast.success("Order placed successfully!");
      await fetchCart();
      navigate("/orders", { state: { newOrderId: data._id } });
    } catch (error) {
      toast.error(error.response?.data?.message || "Could not place order");
    } finally {
      setPlacing(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Checkout</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        <form onSubmit={handlePlaceOrder} className="lg:col-span-2 card p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-800">Shipping Address</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <input
              name="fullName"
              required
              placeholder="Full Name"
              value={form.fullName}
              onChange={handleChange}
              className="input-field"
            />
            <input
              name="phone"
              required
              placeholder="Phone Number"
              value={form.phone}
              onChange={handleChange}
              className="input-field"
            />
          </div>
          <input
            name="address"
            required
            placeholder="Street Address"
            value={form.address}
            onChange={handleChange}
            className="input-field"
          />
          <div className="grid sm:grid-cols-3 gap-4">
            <input
              name="city"
              required
              placeholder="City"
              value={form.city}
              onChange={handleChange}
              className="input-field"
            />
            <input
              name="postalCode"
              required
              placeholder="Postal Code"
              value={form.postalCode}
              onChange={handleChange}
              className="input-field"
            />
            <input
              name="country"
              required
              placeholder="Country"
              value={form.country}
              onChange={handleChange}
              className="input-field"
            />
          </div>

          <h2 className="text-lg font-semibold text-gray-800 pt-4">Payment Method</h2>
          <div className="space-y-2">
            {["Cash on Delivery", "Credit Card", "PayPal"].map((method) => (
              <label key={method} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="paymentMethod"
                  value={method}
                  checked={paymentMethod === method}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <span className="text-gray-700 text-sm">{method}</span>
              </label>
            ))}
          </div>

          <button type="submit" disabled={placing} className="btn-primary w-full mt-4">
            {placing ? "Placing Order..." : "Place Order"}
          </button>
        </form>

        <div className="card p-6 h-fit">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Order Summary</h2>
          <div className="space-y-2 max-h-64 overflow-y-auto mb-4">
            {cart.items?.map((item) => (
              <div key={item.product} className="flex justify-between text-sm text-gray-600">
                <span className="truncate pr-2">
                  {item.name} x {item.qty}
                </span>
                <span>${(item.price * item.qty).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-4 space-y-2">
            <div className="flex justify-between text-sm text-gray-600">
              <span>Subtotal</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-gray-600">
              <span>Shipping</span>
              <span>{shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}</span>
            </div>
            <div className="flex justify-between font-bold text-gray-800 pt-2 border-t">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

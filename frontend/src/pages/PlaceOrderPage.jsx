import React, { useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { FaTruck, FaMapMarkerAlt, FaBoxOpen } from 'react-icons/fa';

const PlaceOrderPage = () => {
    const navigate = useNavigate();
    const { cartItems, clearCart } = useCart();
    const { user } = useAuth();

    const shippingAddress = JSON.parse(localStorage.getItem('shippingAddress'));

    if (!shippingAddress) {
        useEffect(() => navigate('/shipping'), [navigate]);
    }

    const subtotal = cartItems.reduce((acc, item) => acc + item.qty * item.price * 80, 0);
    const shipping = subtotal > 500 ? 0 : 40;
    const total = subtotal + shipping;

    const [showSuccess, setShowSuccess] = React.useState(false);

    const placeOrderHandler = async () => {
        try {
            const config = {
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${user.token}`,
                },
            };

            const { data } = await axios.post(
                'http://127.0.0.1:5000/api/orders',
                {
                    orderItems: cartItems.map(item => ({
                        product: item._id,
                        name: item.name,
                        image: item.imageUrl,
                        price: item.price,
                        qty: item.qty
                    })),
                    shippingAddress,
                    paymentMethod: 'COD',
                    totalPrice: total / 80, // Store in USD for backend
                },
                config
            );

            // Show success modal instead of alert
            setShowSuccess(true);
            clearCart();
            // Navigate after delay is handled by modal button
        } catch (err) {
            alert(err.response && err.response.data.message ? err.response.data.message : err.message);
        }
    };

    if (showSuccess) {
        return (
            <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
                <div className="bg-white rounded-3xl p-10 max-w-md w-full text-center shadow-2xl transform scale-100 animate-in fade-in zoom-in duration-300">
                    <div className="w-24 h-24 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
                        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                    </div>
                    <h2 className="text-3xl font-black text-gray-900 mb-2 uppercase tracking-tighter">Order Placed!</h2>
                    <p className="text-gray-500 font-medium mb-8">Thank you for your purchase. We have received your order and are processing it.</p>

                    <div className="bg-gray-50 rounded-xl p-4 mb-8 border border-gray-100">
                        <div className="flex justify-between text-sm mb-2">
                            <span className="text-gray-500 font-bold uppercase tracking-wider">Amount to Pay</span>
                            <span className="font-black text-gray-900">₹{total.toFixed(0)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-gray-500 font-bold uppercase tracking-wider">Payment Mode</span>
                            <span className="font-bold text-blue-600">Cash on Delivery</span>
                        </div>
                    </div>

                    <button
                        onClick={() => navigate('/myorders')}
                        className="w-full bg-black text-white py-4 rounded-xl font-black uppercase tracking-widest hover:bg-gray-800 transition shadow-lg"
                    >
                        Track Order
                    </button>
                    <button
                        onClick={() => navigate('/')}
                        className="mt-4 text-gray-400 font-bold text-xs uppercase tracking-widest hover:text-gray-600"
                    >
                        Return to Home
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="container mx-auto px-4 max-w-6xl">
                <h1 className="text-3xl font-black text-gray-900 uppercase tracking-tighter mb-10">Confirm Order</h1>

                <div className="flex flex-col lg:flex-row gap-10">
                    <div className="lg:w-2/3 space-y-6">
                        {/* Shipping Info */}
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                            <h2 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-4 flex items-center gap-2">
                                <FaMapMarkerAlt className="text-blue-600" /> Delivery Address
                            </h2>
                            <p className="text-gray-800 font-bold">
                                {shippingAddress.address}, {shippingAddress.city}, {shippingAddress.postalCode}, {shippingAddress.country}
                            </p>
                        </div>

                        {/* Order Items */}
                        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
                            <h2 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-6 flex items-center gap-2">
                                <FaBoxOpen className="text-blue-600" /> Items in Order
                            </h2>
                            <div className="space-y-4">
                                {cartItems.map((item, index) => (
                                    <div key={index} className="flex items-center gap-4 pb-4 border-b border-gray-50 last:border-0 last:pb-0">
                                        <div className="w-16 h-16 bg-gray-50 rounded overflow-hidden p-1">
                                            <img src={item.imageUrl} alt={item.name} className="w-full h-full object-contain" />
                                        </div>
                                        <div className="flex-grow min-w-0">
                                            <h4 className="font-bold text-gray-800 truncate">{item.name}</h4>
                                            <p className="text-xs text-gray-400 font-bold">{item.qty} x ₹{(item.price * 80).toFixed(0)}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-black text-gray-900">₹{(item.qty * item.price * 80).toFixed(0)}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="lg:w-1/3">
                        <div className="bg-white p-8 rounded-lg shadow-xl border border-gray-100 sticky top-24">
                            <h2 className="text-xl font-black text-gray-900 uppercase tracking-tighter mb-8 border-b pb-4">Payment Summary</h2>
                            <div className="space-y-4 mb-8">
                                <div className="flex justify-between text-gray-600 font-medium">
                                    <span>Subtotal</span>
                                    <span>₹{subtotal.toFixed(0)}</span>
                                </div>
                                <div className="flex justify-between text-gray-600 font-medium">
                                    <span>Shipping</span>
                                    <span className={shipping === 0 ? "text-green-600" : ""}>{shipping === 0 ? 'FREE' : `₹${shipping}`}</span>
                                </div>
                                <div className="border-t pt-4 flex justify-between items-end">
                                    <span className="text-lg font-black text-gray-900">Total</span>
                                    <span className="text-3xl font-black text-blue-600">₹{total.toFixed(0)}</span>
                                </div>
                            </div>

                            <div className="bg-green-50 p-4 rounded-sm border border-green-100 mb-8 flex items-start gap-3">
                                <FaTruck className="text-green-600 mt-1" />
                                <div>
                                    <p className="text-xs font-black text-green-700 uppercase tracking-widest">Guaranteed Delivery</p>
                                    <p className="text-[10px] text-green-600 font-bold">Standard: 3 - 5 Business Days</p>
                                </div>
                            </div>

                            <button
                                onClick={placeOrderHandler}
                                className="w-full bg-blue-600 text-white font-black py-4 rounded-sm hover:bg-blue-700 transition transform hover:scale-[1.02] shadow-xl uppercase tracking-widest"
                            >
                                Place Order (COD)
                            </button>
                            <p className="text-[10px] text-center text-gray-400 font-medium mt-4">By placing an order, you agree to our terms & conditions</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PlaceOrderPage;

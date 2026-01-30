import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { FaTrash, FaArrowLeft, FaShoppingCart } from 'react-icons/fa';

const CartPage = () => {
    const { cartItems, removeFromCart, updateQty } = useCart();
    const navigate = useNavigate();

    const subtotal = cartItems.reduce((acc, item) => acc + item.qty * item.price * 80, 0);
    const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);

    if (cartItems.length === 0) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <div className="bg-white p-12 rounded-2xl shadow-sm border border-gray-100 inline-block max-w-lg w-full">
                    <div className="bg-blue-50 w-20 h-20 rounded-full flex items-center justify-center text-blue-600 mx-auto mb-6">
                        <FaShoppingCart size={32} />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
                    <p className="text-gray-500 mb-8 font-medium">Add some items from our collection to get started.</p>
                    <Link to="/" className="inline-block bg-blue-600 text-white font-bold py-3 px-10 rounded-full hover:bg-blue-700 transition shadow-lg">
                        Browse Products
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12 max-w-6xl">
            <h1 className="text-4xl font-black text-gray-900 mb-10 flex items-center gap-4 uppercase tracking-tighter">
                Your Shopping Cart <span className="bg-blue-600 text-white text-xs px-3 py-1 rounded-full">{cartCount} items</span>
            </h1>

            <div className="flex flex-col lg:flex-row gap-10">
                {/* Items List */}
                <div className="lg:w-2/3 space-y-6">
                    {cartItems.map((item) => (
                        <div key={item._id} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row gap-6 hover:shadow-md transition-shadow">
                            <div className="w-full sm:w-32 h-32 bg-gray-50 rounded-xl p-2 flex items-center justify-center flex-shrink-0">
                                <img
                                    src={item.imageUrl.startsWith('http') ? item.imageUrl : `http://127.0.0.1:5000${item.imageUrl}`}
                                    alt={item.name}
                                    className="max-w-full max-h-full object-contain"
                                />
                            </div>
                            <div className="flex-grow flex flex-col justify-between">
                                <div className="flex justify-between items-start gap-4">
                                    <h3 className="text-xl font-bold text-gray-900 line-clamp-1">{item.name}</h3>
                                    <p className="text-xl font-black text-blue-600">₹{(item.price * 80).toFixed(0)}</p>
                                </div>
                                <p className="text-gray-400 text-sm font-medium mb-4">{item.category}</p>

                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Qty:</label>
                                        <select
                                            value={item.qty}
                                            onChange={(e) => updateQty(item._id, Number(e.target.value))}
                                            className="bg-gray-100 border-none rounded-lg px-3 py-1 font-bold text-sm outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                                        >
                                            {[...Array(10).keys()].map(x => (
                                                <option key={x + 1} value={x + 1}>{x + 1}</option>
                                            ))}
                                        </select>
                                    </div>
                                    <button
                                        onClick={() => removeFromCart(item._id)}
                                        className="text-red-500 hover:text-red-700 transition-colors flex items-center gap-1.5 text-xs font-bold uppercase"
                                    >
                                        <FaTrash size={12} /> Remove
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}

                    <Link to="/" className="flex items-center gap-2 text-blue-600 hover:underline font-bold text-sm">
                        <FaArrowLeft /> Continue Shopping
                    </Link>
                </div>

                {/* Summary Sidebar */}
                <div className="lg:w-1/3">
                    <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-50 flex flex-col gap-6 sticky top-24">
                        <h2 className="text-xl font-black text-gray-900 border-b pb-4 uppercase tracking-tighter">Order Summary</h2>
                        <div className="space-y-4">
                            <div className="flex justify-between text-gray-500 font-medium">
                                <span>Subtotal</span>
                                <span>₹{subtotal.toFixed(0)}</span>
                            </div>
                            <div className="flex justify-between text-gray-500 font-medium">
                                <span>Shipping</span>
                                <span className="text-green-600 font-bold uppercase">Free</span>
                            </div>
                            <div className="border-t pt-4 flex justify-between items-end">
                                <span className="text-lg font-bold text-gray-900">Total</span>
                                <span className="text-3xl font-black text-blue-600">₹{subtotal.toFixed(0)}</span>
                            </div>
                        </div>
                        <button
                            onClick={() => navigate('/shipping')}
                            className="w-full bg-blue-600 text-white font-black py-4 rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-100 uppercase tracking-widest"
                        >
                            Checkout Now
                        </button>
                        <p className="text-[10px] text-center text-gray-400 font-bold uppercase tracking-widest">Secure Checkout Powered by Stripe</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CartPage;

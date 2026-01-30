import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FaBox, FaCheckCircle, FaTruck } from 'react-icons/fa';

const MyOrdersPage = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const { user } = useAuth();

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                const config = {
                    headers: {
                        Authorization: `Bearer ${user.token}`,
                    },
                };
                const { data } = await axios.get('http://localhost:5000/api/orders/myorders', config);
                setOrders(data);
                setLoading(false);
            } catch (err) {
                setError(err.response && err.response.data.message ? err.response.data.message : err.message);
                setLoading(false);
            }
        };
        fetchOrders();
    }, [user]);

    if (loading) return (
        <div className="flex flex-col items-center justify-center py-40">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-500 font-medium tracking-tight italic">Loading Your Orders...</p>
        </div>
    );

    if (error) return <div className="container mx-auto px-4 py-20 text-center text-red-600 font-bold">{error}</div>;

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="container mx-auto px-4 max-w-5xl">
                <h1 className="text-3xl font-black text-gray-900 uppercase tracking-tighter mb-10 flex items-center gap-3">
                    <FaBox className="text-blue-600" /> My Orders
                </h1>

                {orders.length === 0 ? (
                    <div className="bg-white p-20 rounded-2xl shadow-sm border border-gray-100 text-center">
                        <h2 className="text-2xl font-bold text-gray-800 mb-2">No orders yet!</h2>
                        <p className="text-gray-400 mb-8">Ready to start shopping?</p>
                        <Link to="/" className="inline-block bg-blue-600 text-white font-bold py-3 px-10 rounded-full hover:bg-blue-700 transition shadow-lg">
                            Shop Now
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-8">
                        {orders.map((order) => (
                            <div key={order._id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
                                <div className="bg-gray-50 px-8 py-4 flex flex-wrap gap-10 justify-between items-center border-b">
                                    <div className="flex gap-10">
                                        <div>
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Order Placed</p>
                                            <p className="text-sm font-bold text-gray-800">{new Date(order.createdAt).toLocaleDateString()}</p>
                                        </div>
                                        <div>
                                            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Total</p>
                                            <p className="text-sm font-black text-blue-600">₹{(order.totalPrice * 80).toFixed(0)}</p>
                                        </div>
                                    </div>
                                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest opacity-50">ID: #{order._id.slice(-8)}</p>
                                </div>
                                <div className="p-8 flex flex-col md:flex-row gap-10 justify-between items-center">
                                    <div className="flex-grow">
                                        {order.isDelivered ? (
                                            <div className="flex items-center gap-2 text-green-600 font-bold uppercase text-xs mb-4">
                                                <FaCheckCircle /> Delivered on {new Date(order.deliveredAt).toLocaleDateString()}
                                            </div>
                                        ) : (
                                            <div className="flex items-center gap-2 text-blue-600 font-bold uppercase text-xs mb-4">
                                                <FaTruck /> Arriving Soon
                                            </div>
                                        )}

                                        <div className="flex gap-4 overflow-x-auto">
                                            {order.orderItems.map((item, idx) => (
                                                <div key={idx} title={item.name} className="w-20 h-20 bg-gray-50 rounded-xl p-2 border border-gray-100">
                                                    <img
                                                        src={item.image}
                                                        alt={item.name}
                                                        className="w-full h-full object-contain"
                                                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80' }}
                                                    />
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="text-center md:text-right border-l-0 md:border-l pl-0 md:pl-10 border-gray-100">
                                        <h4 className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Shipped To</h4>
                                        <p className="text-sm font-bold text-gray-800">{order.shippingAddress.address}</p>
                                        <p className="text-xs text-gray-400 font-medium">{order.shippingAddress.city}, {order.shippingAddress.postalCode}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyOrdersPage;

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { FaClock, FaTag } from 'react-icons/fa';

const DealsPage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDeals = async () => {
            try {
                const { data } = await axios.get('http://localhost:5000/api/products?keyword=Deals');
                // Use the products from the 'Deals' category or fallback to all products if empty
                const deals = data.products && data.products.length > 0 ? data.products : [];
                setProducts(deals);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchDeals();
    }, []);

    if (loading) return <div className="flex justify-center items-center h-screen">Loading Today's Deals...</div>;

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            {/* Bright Header */}
            <div className="bg-white border-b border-gray-100 pt-16 pb-12 px-4 shadow-sm">
                <div className="container mx-auto text-center">
                    <div className="inline-flex items-center gap-2 bg-blue-50 text-blue-600 px-4 py-1.5 rounded-full font-black text-[10px] uppercase tracking-widest mb-6">
                        <FaClock /> Today's Flash Offers
                    </div>
                    <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-4 tracking-tighter uppercase">
                        Exclusive <span className="text-blue-600">Daily Deals</span>
                    </h1>
                    <p className="text-gray-500 max-w-lg mx-auto font-medium">
                        Save up to 40% on top categories. New deals added every 24 hours.
                    </p>
                </div>
            </div>

            <div className="container mx-auto px-4 mt-12">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map(product => (
                        <Link
                            to={`/product/${product._id}`}
                            key={product._id}
                            className="group flex flex-col bg-white border border-gray-100 rounded-3xl overflow-hidden hover:shadow-xl transition-all duration-300"
                        >
                            <div className="relative aspect-square p-8 bg-gray-50/50">
                                <img
                                    src={product.imageUrl ? (product.imageUrl.startsWith('http') ? product.imageUrl : `http://localhost:5000${product.imageUrl}`) : 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80'}
                                    alt={product.name}
                                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500"
                                    onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&q=80' }}
                                />
                                <div className="absolute top-4 left-4 bg-red-600 text-white text-[10px] font-black px-3 py-1 rounded-lg shadow-lg uppercase tracking-tighter">
                                    Flash Deal
                                </div>
                            </div>

                            <div className="p-6 pt-2 flex-grow flex flex-col">
                                <h3 className="text-gray-900 font-bold text-base mb-4 line-clamp-2 h-12 group-hover:text-blue-600 transition-colors">
                                    {product.name}
                                </h3>

                                <div className="mt-auto pt-4 border-t border-gray-50">
                                    <div className="flex items-baseline gap-2 mb-4">
                                        <span className="text-2xl font-black text-gray-900">₹{(product.price * 80 * 0.8).toFixed(0)}</span>
                                        <span className="text-xs text-gray-400 line-through font-bold">₹{(product.price * 80).toFixed(0)}</span>
                                        <span className="text-[10px] text-red-600 font-black">-20%</span>
                                    </div>

                                    <button className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-black text-[11px] uppercase tracking-widest transition-all">
                                        View Offer
                                    </button>
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default DealsPage;

import React from 'react';
import { FaStore, FaHandshake, FaChartLine, FaRocket } from 'react-icons/fa';

const SellPage = () => {
    return (
        <div className="bg-white min-h-screen">
            {/* Hero Section */}
            <div className="bg-[#131921] text-white py-20 px-4">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-4xl md:text-6xl font-black mb-6">Become an Amazon seller</h1>
                    <p className="text-xl text-gray-400 mb-10">More than half the units sold in our stores are from independent sellers.</p>
                    <button
                        onClick={() => alert('Redirecting to Seller Central...')}
                        className="bg-[#febd69] text-[#131921] px-10 py-4 rounded-full font-bold text-lg hover:bg-[#f3a847] transition-all transform hover:scale-105"
                    >
                        Start Selling
                    </button>
                    <p className="mt-4 text-sm text-gray-500">₹600 + GST / month + selling fees</p>
                </div>
            </div>

            {/* Features Section */}
            <div className="max-w-7xl mx-auto py-20 px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="flex flex-col items-center text-center">
                        <div className="bg-blue-100 p-6 rounded-full text-blue-600 mb-6">
                            <FaStore size={40} />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Sell globally</h3>
                        <p className="text-gray-600">Reach millions of customers across the globe through Amazon's localized marketplaces.</p>
                    </div>
                    <div className="flex flex-col items-center text-center">
                        <div className="bg-green-100 p-6 rounded-full text-green-600 mb-6">
                            <FaChartLine size={40} />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Grow your brand</h3>
                        <p className="text-gray-600">Build, manage and protect your brand on Amazon with powerful tools and features.</p>
                    </div>
                    <div className="flex flex-col items-center text-center">
                        <div className="bg-purple-100 p-6 rounded-full text-purple-600 mb-6">
                            <FaRocket size={40} />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Fast fulfillment</h3>
                        <p className="text-gray-600">Let Amazon handle your storage, delivery, returns and customer service with FBA.</p>
                    </div>
                </div>
            </div>

            {/* Trust Section */}
            <div className="bg-gray-50 py-20 px-4">
                <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-12">
                    <div className="flex-1">
                        <h2 className="text-3xl font-bold mb-6">Why shopkeepers trust us?</h2>
                        <ul className="space-y-4">
                            <li className="flex items-start gap-3">
                                <FaHandshake className="text-orange-500 mt-1" />
                                <div>
                                    <span className="font-bold block">Transparent pricing</span>
                                    <span className="text-gray-600">Fixed monthly fee with no hidden charges.</span>
                                </div>
                            </li>
                            <li className="flex items-start gap-3">
                                <FaHandshake className="text-orange-500 mt-1" />
                                <div>
                                    <span className="font-bold block">Secure payments</span>
                                    <span className="text-gray-600">Fast and secure payments directly to your bank account.</span>
                                </div>
                            </li>
                        </ul>
                    </div>
                    <div className="flex-1">
                        <img
                            src="https://images.unsplash.com/photo-1556742049-13da736d7a71?w=800&q=80"
                            alt="Selling"
                            className="rounded-2xl shadow-2xl"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SellPage;

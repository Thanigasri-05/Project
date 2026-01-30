import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaMapMarkerAlt, FaCity, FaFlag, FaMailBulk, FaChevronRight } from 'react-icons/fa';

const ShippingPage = () => {
    const navigate = useNavigate();

    const [address, setAddress] = useState('');
    const [city, setCity] = useState('');
    const [postalCode, setPostalCode] = useState('');
    const [country, setCountry] = useState('India');

    const submitHandler = (e) => {
        e.preventDefault();
        // Save shipping data to local storage for checkout
        localStorage.setItem('shippingAddress', JSON.stringify({ address, city, postalCode, country }));
        alert('Address saved! Proceeding to order confirmation.');

        // Directly handle checkout logic for simplicity in this flow
        // In a real app, this would go to a payment/confirm page
        navigate('/placeorder');
    };

    return (
        <div className="bg-gray-50 min-h-screen py-12">
            <div className="container mx-auto px-4 max-w-2xl">
                <div className="bg-white p-8 md:p-12 rounded-lg shadow-xl border border-gray-100">
                    <div className="flex items-center gap-4 mb-10">
                        <div className="bg-blue-600 p-3 rounded-full text-white shadow-lg shadow-blue-100">
                            <FaMapMarkerAlt size={24} />
                        </div>
                        <div>
                            <h1 className="text-3xl font-black text-gray-900 uppercase tracking-tighter">Shipping Address</h1>
                            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest mt-1">Where should we send your items?</p>
                        </div>
                    </div>

                    <form onSubmit={submitHandler} className="space-y-6">
                        <div>
                            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Street Address</label>
                            <div className="relative">
                                <input
                                    type="text"
                                    required
                                    placeholder="House No, Building, Street Name"
                                    className="w-full pl-4 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold text-gray-800 placeholder:text-gray-300"
                                    value={address}
                                    onChange={(e) => setAddress(e.target.value)}
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">City</label>
                                <div className="relative">
                                    <FaCity className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
                                    <input
                                        type="text"
                                        required
                                        placeholder="Mumbai"
                                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold text-gray-800"
                                        value={city}
                                        onChange={(e) => setCity(e.target.value)}
                                    />
                                </div>
                            </div>
                            <div>
                                <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Pincode</label>
                                <div className="relative">
                                    <FaMailBulk className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
                                    <input
                                        type="text"
                                        required
                                        placeholder="400001"
                                        className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold text-gray-800"
                                        value={postalCode}
                                        onChange={(e) => setPostalCode(e.target.value)}
                                    />
                                </div>
                            </div>
                        </div>

                        <div>
                            <label className="block text-[10px] font-black text-gray-400 uppercase tracking-widest mb-2">Country</label>
                            <div className="relative">
                                <FaFlag className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
                                <input
                                    type="text"
                                    required
                                    className="w-full pl-12 pr-4 py-4 bg-gray-50 border border-gray-200 rounded-sm focus:ring-2 focus:ring-blue-500 outline-none transition-all font-bold text-gray-800"
                                    value={country}
                                    onChange={(e) => setCountry(e.target.value)}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white font-black py-5 rounded-sm hover:bg-blue-700 transition transform hover:scale-[1.01] active:scale-[0.99] shadow-xl uppercase tracking-widest flex items-center justify-center gap-2 mt-8"
                        >
                            Continue to Review <FaChevronRight size={14} />
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default ShippingPage;

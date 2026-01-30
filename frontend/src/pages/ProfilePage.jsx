import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaUser, FaLock, FaEnvelope, FaShieldAlt, FaMapMarkerAlt, FaBell } from 'react-icons/fa';

const ProfilePage = () => {
    const { user } = useAuth();
    const location = useLocation();
    const searchParams = new URLSearchParams(location.search);
    const initialTab = searchParams.get('tab') || 'settings';

    const [activeTab, setActiveTab] = useState(initialTab);

    useEffect(() => {
        const tab = new URLSearchParams(location.search).get('tab');
        if (tab) {
            setActiveTab(tab);
        }
    }, [location.search]);

    if (!user) {
        return (
            <div className="container mx-auto px-4 py-20 text-center">
                <h1 className="text-2xl font-bold mb-4">Please login to view your profile</h1>
                <a href="/login" className="bg-blue-600 text-white px-8 py-3 rounded-full font-bold">Login</a>
            </div>
        );
    }

    const tabs = [
        { id: 'settings', label: 'Account Settings', icon: <FaUser /> },
        { id: 'security', label: 'Login & Security', icon: <FaLock /> },
        { id: 'address', label: 'My Addresses', icon: <FaMapMarkerAlt /> },
        { id: 'notifications', label: 'Notifications', icon: <FaBell /> },
    ];

    return (
        <div className="bg-gray-50 min-h-screen pb-20">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 py-12 mb-8">
                <div className="container mx-auto px-4">
                    <div className="flex flex-col md:flex-row items-center gap-8">
                        <div className="w-32 h-32 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 text-5xl font-black shadow-inner">
                            {user.name.charAt(0)}
                        </div>
                        <div className="text-center md:text-left">
                            <h1 className="text-4xl font-black text-gray-900 mb-2">{user.name}</h1>
                            <p className="text-gray-500 font-medium flex items-center justify-center md:justify-start gap-2">
                                <FaEnvelope className="text-blue-500" /> {user.email}
                            </p>
                            <div className="mt-4 flex gap-2">
                                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase">{user.role}</span>
                                <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-bold uppercase">Customer since 2026</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4">
                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar Tabs */}
                    <div className="lg:w-1/4 space-y-2">
                        {tabs.map(tab => (
                            <button
                                key={tab.id}
                                onClick={() => setActiveTab(tab.id)}
                                className={`w-full flex items-center gap-4 px-6 py-4 rounded-2xl font-bold text-sm transition-all ${activeTab === tab.id
                                    ? 'bg-blue-600 text-white shadow-lg'
                                    : 'bg-white text-gray-600 hover:bg-gray-100'
                                    }`}
                            >
                                <span className="text-lg">{tab.icon}</span>
                                {tab.label}
                            </button>
                        ))}
                    </div>

                    {/* Content Area */}
                    <div className="lg:w-3/4">
                        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100">
                            {activeTab === 'settings' && (
                                <div>
                                    <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                                        <FaUser className="text-blue-600" /> Personal Information
                                    </h2>
                                    <form className="space-y-6 max-w-2xl">
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                            <div>
                                                <label className="block text-xs font-black text-gray-400 uppercase mb-2">Full Name</label>
                                                <input type="text" defaultValue={user.name} className="w-full px-4 py-3 rounded-xl border-2 border-gray-50 focus:border-blue-500 outline-none font-medium" />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-black text-gray-400 uppercase mb-2">Email Address</label>
                                                <input type="email" defaultValue={user.email} className="w-full px-4 py-3 rounded-xl border-2 border-gray-50 focus:border-blue-500 outline-none font-medium bg-gray-50 cursor-not-allowed" disabled />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-xs font-black text-gray-400 uppercase mb-2">Phone Number</label>
                                            <input type="text" placeholder="+91 98765 43210" className="w-full px-4 py-3 rounded-xl border-2 border-gray-50 focus:border-blue-500 outline-none font-medium" />
                                        </div>
                                        <div className="pt-4">
                                            <button type="button" onClick={() => alert('Profile Updated!')} className="bg-blue-600 text-white px-10 py-3 rounded-full font-black hover:bg-blue-700 transition-all shadow-md active:scale-95">
                                                SAVE CHANGES
                                            </button>
                                        </div>
                                    </form>
                                </div>
                            )}

                            {activeTab === 'security' && (
                                <div>
                                    <h2 className="text-2xl font-bold mb-8 flex items-center gap-3">
                                        <FaShieldAlt className="text-green-600" /> Login & Security
                                    </h2>
                                    <div className="space-y-6">
                                        <div className="flex items-center justify-between p-6 bg-gray-50 rounded-2xl border border-gray-100">
                                            <div>
                                                <h3 className="font-bold text-gray-900">Password</h3>
                                                <p className="text-sm text-gray-500">Last changed: 3 months ago</p>
                                            </div>
                                            <button className="text-blue-600 font-bold hover:underline">Edit</button>
                                        </div>
                                        <div className="flex items-center justify-between p-6 bg-gray-50 rounded-2xl border border-gray-100">
                                            <div>
                                                <h3 className="font-bold text-gray-900">Two-Step Verification</h3>
                                                <p className="text-sm text-gray-500">Currently: Enabled (Standard)</p>
                                            </div>
                                            <button className="text-blue-600 font-bold hover:underline">Manage</button>
                                        </div>
                                        <div className="flex items-center justify-between p-6 bg-gray-50 rounded-2xl border border-gray-100">
                                            <div>
                                                <h3 className="font-bold text-gray-900">Secure Logout</h3>
                                                <p className="text-sm text-gray-500">Log out from all other active devices</p>
                                            </div>
                                            <button className="text-red-500 font-bold hover:underline">Logout All</button>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {(activeTab === 'address' || activeTab === 'notifications') && (
                                <div className="text-center py-20">
                                    <div className="text-6xl mb-6">📂</div>
                                    <h3 className="text-2xl font-bold text-gray-800 mb-2">No records found</h3>
                                    <p className="text-gray-500">You haven't added any information here yet.</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;

import React, { useState } from 'react';
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';

const ContactPage = () => {
    const [status, setStatus] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        setStatus('sending');
        setTimeout(() => {
            setStatus('sent');
            alert('Message Sent Successfully! Our team will contact you soon.');
        }, 1500);
    };

    return (
        <div className="bg-gray-50 min-h-screen py-16 px-4">
            <div className="max-w-6xl mx-auto">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-black text-gray-900 mb-4 tracking-tighter">Contact Our Support</h1>
                    <p className="text-gray-500 font-medium text-lg">We're here to help you 24/7. Choose your preferred way to reach us.</p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Contact Info */}
                    <div className="space-y-6">
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 transition-all hover:shadow-md">
                            <div className="bg-blue-50 text-blue-600 w-12 h-12 rounded-2xl flex items-center justify-center text-xl mb-6">
                                <FaPhone />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Call Us</h3>
                            <p className="text-gray-500 font-medium">+91 1800-MEEZON-HELP</p>
                        </div>
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 transition-all hover:shadow-md">
                            <div className="bg-pink-50 text-pink-600 w-12 h-12 rounded-2xl flex items-center justify-center text-xl mb-6">
                                <FaEnvelope />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Email Us</h3>
                            <p className="text-gray-500 font-medium">support@meezonflip.com</p>
                        </div>
                        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 transition-all hover:shadow-md">
                            <div className="bg-green-50 text-green-600 w-12 h-12 rounded-2xl flex items-center justify-center text-xl mb-6">
                                <FaMapMarkerAlt />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Office</h3>
                            <p className="text-gray-500 font-medium italic">Bengaluru, Karnataka, India</p>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="lg:col-span-2">
                        <div className="bg-white p-10 rounded-[2rem] shadow-xl border border-gray-50 relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-600/5 rounded-full -mr-16 -mt-16"></div>

                            <h2 className="text-2xl font-bold text-gray-900 mb-8 relative z-10">Send us a message</h2>

                            <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-xs font-black text-gray-400 uppercase mb-2">Full Name</label>
                                        <input required type="text" className="w-full px-5 py-4 rounded-2xl border-2 border-gray-50 focus:border-blue-500 outline-none font-medium transition-all" placeholder="John Doe" />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-black text-gray-400 uppercase mb-2">Order ID (optional)</label>
                                        <input type="text" className="w-full px-5 py-4 rounded-2xl border-2 border-gray-50 focus:border-blue-500 outline-none font-medium transition-all" placeholder="#MF-12345" />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-xs font-black text-gray-400 uppercase mb-2">Subject</label>
                                    <select className="w-full px-5 py-4 rounded-2xl border-2 border-gray-50 focus:border-blue-500 outline-none font-medium transition-all bg-white">
                                        <option>Delivery Tracking</option>
                                        <option>Refund Request</option>
                                        <option>Product Quality</option>
                                        <option>Others</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-xs font-black text-gray-400 uppercase mb-2">Message</label>
                                    <textarea required rows="4" className="w-full px-5 py-4 rounded-2xl border-2 border-gray-50 focus:border-blue-500 outline-none font-medium transition-all resize-none" placeholder="Describe your issue here..."></textarea>
                                </div>
                                <button
                                    disabled={status === 'sending'}
                                    className={`w-full flex items-center justify-center gap-3 py-5 rounded-2xl font-black text-lg transition-all shadow-lg active:scale-95 ${status === 'sending' ? 'bg-gray-400' : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/30'
                                        }`}
                                >
                                    <FaPaperPlane /> {status === 'sending' ? 'SENDING...' : 'SEND MESSAGE'}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ContactPage;

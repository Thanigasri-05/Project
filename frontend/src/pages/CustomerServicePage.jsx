import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaHeadset, FaShippingFast, FaUndo, FaLock, FaUserAlt, FaCreditCard } from 'react-icons/fa';

const CustomerServicePage = () => {
    const [searchTerm, setSearchTerm] = React.useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        if (e) e.preventDefault();
        if (searchTerm.trim()) {
            navigate(`/?keyword=${searchTerm}`);
        }
    };

    const helpTopics = [
        { icon: <FaShippingFast />, title: 'Your Orders', desc: 'Track packages, edit or cancel orders' },
        { icon: <FaUndo />, title: 'Returns & Refunds', desc: 'Return or exchange items, print return labels' },
        { icon: <FaLock />, title: 'Login & Security', desc: 'Manage password, email and mobile number' },
        { icon: <FaUserAlt />, title: 'Account Settings', desc: 'Manage your profile and communication preferences' },
        { icon: <FaCreditCard />, title: 'Payment Options', desc: 'Add or edit payment methods' },
        { icon: <FaHeadset />, title: 'Contact Us', desc: 'Reach our team via call, chat or email' },
    ];

    return (
        <div className="bg-gray-50 min-h-screen">
            <div className="bg-white border-b border-gray-200 py-12 px-4 shadow-sm">
                <div className="max-w-4xl mx-auto text-center">
                    <h1 className="text-3xl md:text-4xl font-black text-gray-900 mb-4">Hello. What can we help you with?</h1>
                    <form onSubmit={handleSearch} className="relative max-w-xl mx-auto mt-8">
                        <input
                            type="text"
                            placeholder="Type a question or topic"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full px-6 py-4 rounded-xl border-2 border-gray-100 focus:border-blue-500 outline-none transition-all shadow-sm text-lg"
                        />
                        <button
                            type="submit"
                            className="absolute right-4 top-1/2 -translate-y-1/2 bg-blue-600 text-white px-6 py-2 rounded-lg font-bold hover:bg-blue-700 transition-colors"
                        >
                            Search
                        </button>
                    </form>
                </div>
            </div>

            <div className="max-w-6xl mx-auto py-16 px-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {helpTopics.map((topic, index) => {
                        let target = '/profile';
                        if (topic.title === 'Payment Options') target = '/cart';
                        if (topic.title === 'Your Orders' || topic.title === 'Returns & Refunds') target = '/myorders';
                        if (topic.title === 'Login & Security') target = '/profile?tab=security';
                        if (topic.title === 'Account Settings') target = '/profile?tab=settings';
                        if (topic.title === 'Contact Us') target = '/contact';

                        return (
                            <Link
                                key={index}
                                to={target}
                                className="bg-white p-8 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-all cursor-pointer group hover:-translate-y-1 block"
                            >
                                <div className="text-blue-600 text-3xl mb-6 group-hover:scale-110 transition-transform">
                                    {topic.icon}
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 mb-2">{topic.title}</h3>
                                <p className="text-gray-500 font-medium leading-relaxed">{topic.desc}</p>
                            </Link>
                        );
                    })}
                </div>

                <div className="mt-20 bg-blue-600 rounded-3xl p-12 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl overflow-hidden relative">
                    <div className="relative z-10">
                        <h2 className="text-3xl font-black mb-4">Still need help?</h2>
                        <p className="text-blue-100 text-lg max-w-md">Our customer service team is available 24/7 to assist you with any questions or concerns.</p>
                    </div>
                    <button
                        onClick={() => alert('Launching MeezonFlip Live Chat... This may take a few seconds.')}
                        className="relative z-10 bg-white text-blue-600 px-10 py-4 rounded-full font-black text-lg hover:bg-gray-100 transition-all shadow-lg active:scale-95"
                    >
                        CHAT WITH US
                    </button>
                    {/* Decorative circle */}
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
                </div>
            </div>
        </div>
    );
};

export default CustomerServicePage;

import React from 'react';
import { Link } from 'react-router-dom';
import { FaBars, FaBolt } from 'react-icons/fa';

const SubHeader = () => {
    const navItems = [
        { label: 'Deals', link: '/deals', hot: true },
        { label: 'Mobiles', link: '/?keyword=Mobiles' },
        { label: "Men's Fashion", link: "/?keyword=Men's Fashion" },
        { label: "Women's Fashion", link: "/?keyword=Women's Fashion" },
        { label: 'Electronics', link: '/?keyword=Electronics' },
        { label: 'Home & Kitchen', link: '/?keyword=Home & Kitchen' },
        { label: 'Sell', link: '/sell' },
        { label: 'Customer Service', link: '/customer-service' },
    ];

    return (
        <div className="bg-blue-600 shadow-md text-white/95 py-2.5">
            <div className="container mx-auto flex items-center px-4 gap-4 overflow-x-auto no-scrollbar whitespace-nowrap">
                {/* All Menu Button */}
                <Link to="/" className="flex items-center gap-2 hover:text-white transition-colors font-bold uppercase text-xs tracking-wide py-1 px-3 bg-white/10 rounded-lg">
                    <FaBars size={12} />
                    <span>All</span>
                </Link>

                <div className="h-4 w-[1px] bg-white/20 shrink-0"></div>

                {/* Nav Items */}
                <div className="flex items-center gap-1 sm:gap-4">
                    {navItems.map((item, index) => (
                        <Link
                            key={index}
                            to={item.link}
                            className="flex items-center gap-1.5 px-3 py-1 hover:text-blue-200 transition-colors uppercase text-[11px] font-black tracking-widest group"
                        >
                            {item.hot && <FaBolt className="text-yellow-400 group-hover:animate-bounce" size={10} />}
                            {item.label}
                        </Link>
                    ))}
                </div>

                {/* Desktop Sale Info */}
                <div className="ml-auto hidden xl:flex items-center gap-4">
                    <div className="h-4 w-[1px] bg-white/20"></div>
                    <span className="text-[11px] font-black uppercase italic tracking-[0.2em] text-blue-100">
                        Limited Time <span className="text-white">Offer!</span>
                    </span>
                </div>
            </div>
        </div>
    );
};

export default SubHeader;

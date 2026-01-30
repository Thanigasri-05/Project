import { Link } from 'react-router-dom';
import React from 'react';

const categories = [
    { name: 'Mobiles', icon: '📱' },
    { name: 'Fashion', icon: '👕' },
    { name: 'Electronics', icon: '💻' },
    { name: 'Home', icon: '🏠' },
    { name: 'Beauty', icon: '💄' },
    { name: 'Appliances', icon: '📺' },
    { name: 'Toys', icon: '🧸' },
    { name: 'Furniture', icon: '🛋️' }
];

const CategoryIcons = () => {
    return (
        <div className="bg-white shadow-sm mb-6 overflow-x-auto scrollbar-hide">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center min-w-max md:min-w-0 md:justify-center md:gap-12 lg:gap-16">
                {categories.map((cat) => (
                    <Link
                        to={`/?keyword=${cat.name}`}
                        key={cat.name}
                        className="flex flex-col items-center cursor-pointer group px-2 no-underline"
                    >
                        <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center text-3xl mb-1 group-hover:bg-blue-100 transition-colors duration-200">
                            {cat.icon}
                        </div>
                        <span className="text-sm font-semibold text-gray-700 group-hover:text-blue-600 transition-colors duration-200">
                            {cat.name}
                        </span>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default CategoryIcons;

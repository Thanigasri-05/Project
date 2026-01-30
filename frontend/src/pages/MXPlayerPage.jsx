import React from 'react';
import { FaPlayCircle, FaChevronRight, FaStar, FaHistory, FaPlus } from 'react-icons/fa';

const MXPlayerPage = () => {
    const categories = [
        "Special Edition",
        "Movies",
        "TV Shows",
        "News",
        "Music",
        "Short Videos"
    ];

    const trendingContent = [
        { id: 1, title: "Stranger Things", img: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?w=500&q=80", rating: "4.8" },
        { id: 2, title: "The Witcher", img: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&q=80", rating: "4.5" },
        { id: 3, title: "Money Heist", img: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?w=500&q=80", rating: "4.9" },
        { id: 4, title: "The Boys", img: "https://images.unsplash.com/photo-1509248961158-e54f6934749c?w=500&q=80", rating: "4.6" },
        { id: 5, title: "Mirzapur", img: "https://images.unsplash.com/photo-1616530940355-351fabd9524b?w=500&q=80", rating: "4.7" }
    ];

    return (
        <div className="bg-[#0f171e] min-h-screen text-white font-sans">
            {/* Nav Bar */}
            <div className="bg-[#1a242f] px-8 py-4 flex items-center gap-8 border-b border-gray-800">
                <div className="flex items-center gap-2">
                    <FaPlayCircle size={32} className="text-[#00a8e1]" />
                    <span className="text-2xl font-bold tracking-tighter">MX<span className="text-[#00a8e1]">PLAYER</span></span>
                </div>
                <div className="flex gap-6 text-sm font-bold text-gray-400">
                    {categories.map(cat => (
                        <span key={cat} className="hover:text-white cursor-pointer transition-colors px-2 py-1">{cat}</span>
                    ))}
                </div>
            </div>

            {/* Hero Video Section */}
            <div className="relative h-[500px] w-full group overflow-hidden">
                <img
                    src="https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1600&q=80"
                    className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-1000"
                    alt="Hero"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-[#0f171e] via-transparent to-transparent"></div>
                <div className="absolute bottom-20 left-12 max-w-xl">
                    <span className="bg-[#00a8e1] text-xs font-black px-2 py-1 rounded-sm mb-4 inline-block tracking-widest uppercase">Streaming Now</span>
                    <h1 className="text-6xl font-black mb-4 leading-tight italic">GRAND <br />HEIST <span className="text-[#00a8e1]">II</span></h1>
                    <div className="flex items-center gap-4 text-sm text-gray-300 mb-6 font-bold">
                        <span className="border border-gray-500 px-1 rounded-sm text-[10px]">U/A 16+</span>
                        <span>2h 15m</span>
                        <span className="flex items-center gap-1 text-yellow-400"><FaStar size={12} /> 9.2</span>
                        <span>Action • Thriller</span>
                    </div>
                    <div className="flex gap-4">
                        <button className="bg-white text-black px-8 py-3 rounded font-black hover:bg-gray-200 transition-all flex items-center gap-2">
                            <FaPlayCircle /> WATCH NOW
                        </button>
                        <button className="bg-gray-700/50 backdrop-blur px-8 py-3 rounded font-black hover:bg-gray-600 transition-all flex items-center gap-2 border border-gray-500">
                            <FaPlus /> MY LIST
                        </button>
                    </div>
                </div>
            </div>

            {/* Content Carousels */}
            <div className="px-12 py-12 -mt-20 relative z-10">
                <div className="mb-12">
                    <div className="flex justify-between items-end mb-6">
                        <h2 className="text-2xl font-bold flex items-center gap-2 italic">
                            Trending Now <FaChevronRight size={14} className="text-[#00a8e1]" />
                        </h2>
                    </div>
                    <div className="flex gap-4 overflow-x-auto pb-8 scrollbar-hide">
                        {trendingContent.map(item => (
                            <div key={item.id} className="min-w-[280px] group cursor-pointer">
                                <div className="relative aspect-video overflow-hidden rounded-md border-2 border-transparent hover:border-[#00a8e1] transition-all">
                                    <img src={item.img} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <FaPlayCircle size={48} className="text-white drop-shadow-lg" />
                                    </div>
                                    <div className="absolute bottom-2 right-2 bg-black/60 px-2 py-1 rounded text-[10px] font-bold">
                                        EPISODE {item.id}
                                    </div>
                                </div>
                                <h3 className="mt-3 font-bold text-gray-200 group-hover:text-white">{item.title}</h3>
                                <div className="flex items-center gap-2 text-[12px] text-gray-500 mt-1">
                                    <span className="text-yellow-500 font-bold">{item.rating} Rating</span>
                                    <span>•</span>
                                    <span>Season 1</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                    <div className="bg-gradient-to-br from-[#1a242f] to-[#0f171e] p-8 rounded-xl border border-gray-800 hover:border-gray-600 transition-all">
                        <div className="flex items-center justify-between mb-4">
                            <FaHistory size={24} className="text-[#00a8e1]" />
                            <span className="text-[10px] bg-gray-700 px-2 py-1 rounded uppercase font-bold tracking-widest text-gray-400">Continue Watching</span>
                        </div>
                        <h3 className="text-xl font-black mb-2 italic">THE LAST FRONTIER</h3>
                        <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden mb-4">
                            <div className="bg-[#00a8e1] h-full w-[65%]"></div>
                        </div>
                        <span className="text-xs text-gray-500 font-bold">45m left • S1 E4</span>
                    </div>
                    <div className="bg-gradient-to-br from-[#1a242f] to-[#0f171e] p-8 rounded-xl border border-gray-800 hover:border-gray-600 transition-all flex flex-col justify-center">
                        <h3 className="text-3xl font-black mb-2 text-[#00a8e1] italic">MX GOLD</h3>
                        <p className="text-sm text-gray-400 mb-4 font-bold uppercase tracking-tight">Experience Ad-free entertainment and 4K streaming</p>
                        <button className="bg-[#ffd814] text-black w-fit px-6 py-2 rounded text-sm font-black hover:bg-[#f7ca00]">UPGRADE NOW</button>
                    </div>
                </div>
            </div>

            <style jsx>{`
                .scrollbar-hide::-webkit-scrollbar {
                    display: none;
                }
                .scrollbar-hide {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </div>
    );
};

export default MXPlayerPage;

import { useState, useEffect } from 'react';
import axios from 'axios';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaStar, FaHeart } from 'react-icons/fa';
import { useWishlist } from '../context/WishlistContext';

const HomePage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const location = useLocation();
    const navigate = useNavigate();
    const searchParams = new URLSearchParams(location.search);
    const keyword = searchParams.get('keyword') || '';
    const { toggleWishlist, isInWishlist } = useWishlist();

    const fetchProducts = async (search = '') => {
        try {
            setLoading(true);
            const { data } = await axios.get(`http://localhost:5000/api/products?keyword=${search}`);
            setProducts(data.products);
            setLoading(false);
        } catch (err) {
            setError(err.response && err.response.data.message ? err.response.data.message : err.message);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts(keyword);
    }, [keyword]);

    const heroContent = {
        'Mobiles': {
            title: 'Latest',
            accent: 'Smartphones.',
            desc: 'Stay connected with the world’s most advanced mobile technology and accessories.',
            img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80'
        },
        'Electronics': {
            title: 'Cutting-Edge',
            accent: 'Electronics.',
            desc: 'Powerful laptops, premium audio, and smart gadgets to elevate your digital life.',
            img: 'https://images.unsplash.com/photo-1498049794561-7780e7231661?w=800&q=80'
        },
        "Men's Fashion": {
            title: "Men's",
            accent: 'Style.',
            desc: 'From classic streetwear to tailored elegance—elevate your wardrobe today.',
            img: 'https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?w=800&q=80'
        },
        'Men Fashion': {
            title: "Men's",
            accent: 'Style.',
            desc: 'From classic streetwear to tailored elegance—elevate your wardrobe today.',
            img: 'https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?w=800&q=80'
        },
        "Women's Fashion": {
            title: "Women's",
            accent: 'Trends.',
            desc: 'Discover timeless essentials and seasonal must-haves for every occasion.',
            img: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80'
        },
        'Home & Kitchen': {
            title: 'Modern',
            accent: 'Homes.',
            desc: 'Craft your dream space with our collection of premium appliances and decor.',
            img: 'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=800&q=80'
        },
        'Home': {
            title: 'Modern',
            accent: 'Homes.',
            desc: 'Craft your dream space with our collection of premium appliances and decor.',
            img: 'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=800&q=80'
        },
        'Kitchen': {
            title: 'Premium',
            accent: 'Kitchen.',
            desc: 'High-performance tools and appliances for the heart of your home.',
            img: 'https://images.unsplash.com/photo-1556909212-d5b604d0c90d?w=800&q=80'
        },
        'default': {
            title: 'Premium',
            accent: 'Shopping.',
            desc: 'Discover a world of high-quality products curated for your modern lifestyle. Quality simplified.',
            img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=800&q=80'
        }
    };

    const currentHero = heroContent[keyword] || heroContent['default'];

    if (loading) return (
        <div className="flex flex-col items-center justify-center py-40 min-h-screen bg-gray-50">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <div className="text-gray-500 font-medium font-bold uppercase tracking-widest text-xs italic">Loading store...</div>
        </div>
    );

    return (
        <div className="bg-white min-h-screen pb-20">
            <div className="bg-gradient-to-br from-blue-700 to-blue-900 py-32 px-4 relative overflow-hidden mb-16">
                <div className="container mx-auto relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
                    <div className="text-left max-w-2xl">
                        <span className="inline-block bg-white/20 text-white rounded-full px-4 py-1.5 text-xs font-black uppercase tracking-widest mb-4 border border-white/10">
                            {keyword || 'Premium Experience 2026'}
                        </span>
                        <h1 className="text-5xl md:text-7xl font-black text-white mb-6 leading-tight tracking-tighter">
                            {currentHero.title} <br /><span className="text-blue-200">{currentHero.accent}</span>
                        </h1>
                        <p className="text-blue-100 text-lg md:text-xl mb-10 font-medium leading-relaxed opacity-90">
                            {currentHero.desc}
                        </p>
                        <div className="flex flex-wrap gap-4">
                            <button onClick={() => document.getElementById('collection').scrollIntoView({ behavior: 'smooth' })} className="bg-white text-blue-700 px-10 py-4 rounded-xl font-black text-sm uppercase tracking-widest shadow-xl hover:bg-blue-50 transition-all active:scale-95">
                                Explore Store
                            </button>
                            <Link to="/register" className="bg-blue-600/30 text-white border border-white/20 px-10 py-4 rounded-xl font-black text-sm uppercase tracking-widest hover:bg-blue-600/50 transition-all active:scale-95">
                                Join Now
                            </Link>
                        </div>
                    </div>

                    <div className="hidden lg:block w-1/3 p-4 bg-white/10 backdrop-blur-md rounded-[3rem] border border-white/10 rotate-3 transform transition-transform hover:rotate-0 duration-500">
                        <img
                            src={currentHero.img}
                            alt={keyword || 'Hero Image'}
                            className="w-full h-full object-cover rounded-[2.5rem] shadow-2xl"
                        />
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4" id="collection">
                <div className="flex flex-col md:flex-row justify-between items-center mb-12 gap-8 border-b border-gray-100 pb-8">
                    <div>
                        <h2 className="text-3xl font-black text-gray-900 tracking-tighter mb-1 uppercase">
                            {keyword ? `Search: ${keyword}` : 'Trending Now'}
                        </h2>
                        <p className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">Showing {products.length} exclusive items</p>
                    </div>

                    <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar items-center">
                        {['All', 'Women\'s Fashion', 'Men\'s Fashion', 'Mobiles', 'Electronics', 'Home & Kitchen'].map(cat => (
                            <button
                                key={cat}
                                onClick={() => cat === 'All' ? navigate('/') : navigate(`/?keyword=${cat}`)}
                                className={`px-6 py-2.5 rounded-full font-black text-[11px] uppercase tracking-widest transition-all ${(keyword === cat) || (cat === 'All' && !keyword)
                                    ? 'bg-blue-600 text-white shadow-lg'
                                    : 'text-gray-500 hover:text-blue-600 hover:bg-blue-50'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    {products.map((product) => (
                        <div key={product._id} className="group relative flex flex-col bg-white border border-gray-100 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-500">
                            <div className="aspect-square bg-gray-50 p-8 flex items-center justify-center relative overflow-hidden">
                                <Link to={`/product/${product._id}`} className="w-full h-full">
                                    <img
                                        src={product.imageUrl ? (product.imageUrl.startsWith('http') ? product.imageUrl : `http://localhost:5000${product.imageUrl}`) : 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80'}
                                        alt={product.name}
                                        className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700"
                                        onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80' }}
                                    />
                                </Link>

                                <button
                                    onClick={() => toggleWishlist(product)}
                                    className={`absolute top-4 left-4 p-2.5 rounded-full shadow-md transition-all active:scale-90 z-10 ${isInWishlist(product._id) ? 'bg-red-500 text-white' : 'bg-white text-gray-400 hover:text-red-500'}`}
                                >
                                    <FaHeart size={14} className={isInWishlist(product._id) ? 'fill-current' : ''} />
                                </button>

                                <div className="absolute top-4 right-4 flex items-center gap-1 bg-white/90 backdrop-blur-sm px-2 py-1 rounded-lg border border-gray-100 shadow-sm">
                                    <FaStar size={10} className="text-blue-600 fill-current" />
                                    <span className="text-[10px] font-black text-blue-600">{product.rating || '4.5'}</span>
                                </div>
                            </div>
                            <div className="p-6">
                                <p className="text-[10px] text-blue-600 font-black uppercase tracking-widest mb-2">{product.category}</p>
                                <h3 className="text-base font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-4 line-clamp-1">{product.name}</h3>
                                <div className="flex items-center justify-between mt-auto pt-4 border-t border-gray-50">
                                    <span className="text-xl font-black text-gray-900">₹{product.price * 80}</span>
                                    <Link to={`/product/${product._id}`} className="text-[10px] bg-gray-100 text-gray-500 px-3 py-1 rounded-full font-black uppercase tracking-tighter group-hover:bg-blue-600 group-hover:text-white transition-colors">Details</Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default HomePage;

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { FaSearch, FaShoppingCart, FaUser, FaHeart, FaMicrophone, FaMicrophoneSlash } from 'react-icons/fa';

const Header = () => {
    const { user, logout } = useAuth();
    const { cartItems } = useCart();
    const { wishlistItems } = useWishlist();
    const [keyword, setKeyword] = useState('');
    const [isListening, setIsListening] = useState(false);
    const navigate = useNavigate();

    const cartCount = cartItems.reduce((acc, item) => acc + item.qty, 0);
    const wishlistCount = wishlistItems.length;

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleSearch = (e) => {
        if (e) e.preventDefault();
        if (keyword.trim()) {
            navigate(`/?keyword=${keyword}`);
        } else {
            navigate('/');
        }
    };

    const startListening = () => {
        const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SpeechRecognition) {
            alert("Your browser does not support voice recognition. Please try Chrome or Edge.");
            return;
        }

        const recognition = new SpeechRecognition();
        recognition.lang = 'en-US';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;

        recognition.onstart = () => setIsListening(true);
        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            setKeyword(transcript);
            navigate(`/?keyword=${transcript}`);
            setIsListening(false);
        };
        recognition.onerror = () => setIsListening(false);
        recognition.onend = () => setIsListening(false);
        recognition.start();
    };

    return (
        <header className="bg-white border-b border-gray-100 sticky top-0 z-[100] w-full py-4 shadow-sm">
            <div className="container mx-auto px-4 flex items-center justify-between gap-6">
                {/* Logo */}
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="bg-blue-600 p-2 rounded-xl text-white shadow-sm transition-transform group-hover:scale-105">
                        <FaShoppingCart size={20} />
                    </div>
                    <span className="text-2xl font-black text-gray-900 tracking-tighter uppercase">
                        MEEZON<span className="text-blue-600">FLIP</span>
                    </span>
                </Link>

                {/* Search Bar */}
                <form onSubmit={handleSearch} className="flex-grow max-w-xl hidden md:flex items-center bg-gray-50 rounded-full px-5 py-2.5 border border-gray-200 focus-within:border-blue-500 focus-within:bg-white transition-all">
                    <input
                        type="text"
                        placeholder="Search for items, brands and more..."
                        className="bg-transparent border-none outline-none flex-grow text-sm font-medium text-gray-700 placeholder-gray-400"
                        value={keyword}
                        onChange={(e) => setKeyword(e.target.value)}
                    />
                    <div className="flex items-center gap-3">
                        <button
                            type="button"
                            onClick={startListening}
                            className={`p-1.5 rounded-full transition-all ${isListening ? 'bg-red-500 text-white animate-pulse' : 'text-gray-400 hover:text-blue-600'}`}
                        >
                            {isListening ? <FaMicrophoneSlash size={14} /> : <FaMicrophone size={14} />}
                        </button>
                        <div className="w-[1px] h-4 bg-gray-300"></div>
                        <button type="submit" className="text-gray-400 hover:text-blue-600 transition-colors">
                            <FaSearch size={16} />
                        </button>
                    </div>
                </form>

                {/* Actions */}
                <div className="flex items-center gap-4 sm:gap-6">
                    <Link to="/wishlist" className="flex flex-col items-center group relative">
                        <FaHeart size={20} className={`transition-colors ${wishlistCount > 0 ? 'text-red-500' : 'text-gray-400 group-hover:text-red-500'}`} />
                        {wishlistCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[9px] font-black w-3.5 h-3.5 flex items-center justify-center rounded-full border border-white shadow-sm">
                                {wishlistCount}
                            </span>
                        )}
                        <span className="text-[9px] font-black text-gray-400 mt-1 uppercase tracking-widest group-hover:text-red-500 transition-colors">Wishlist</span>
                    </Link>

                    <Link to="/cart" className="flex flex-col items-center group relative">
                        <FaShoppingCart size={20} className={`transition-colors ${cartCount > 0 ? 'text-blue-600' : 'text-gray-400 group-hover:text-blue-600'}`} />
                        {cartCount > 0 && (
                            <span className="absolute -top-1 -right-1 bg-blue-600 text-white text-[9px] font-black w-3.5 h-3.5 flex items-center justify-center rounded-full border border-white shadow-sm">
                                {cartCount}
                            </span>
                        )}
                        <span className="text-[9px] font-black text-gray-400 mt-1 uppercase tracking-widest group-hover:text-blue-600 transition-colors">Cart</span>
                    </Link>

                    <div className="h-8 w-[1px] bg-gray-200 mx-1 hidden sm:block"></div>

                    {user ? (
                        <div className="relative group">
                            <button className="flex items-center gap-2 group cursor-pointer">
                                <div className="bg-gray-100 p-2 rounded-full text-gray-500 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
                                    <FaUser size={16} />
                                </div>
                                <div className="hidden lg:block text-left">
                                    <p className="text-[9px] text-gray-400 font-black uppercase leading-none tracking-tighter">Account</p>
                                    <p className="text-xs font-black text-gray-800">{user.name.split(' ')[0]}</p>
                                </div>
                            </button>

                            <div className="absolute top-full right-0 mt-2 w-52 bg-white border border-gray-100 rounded-2xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50 py-2 border-t-4 border-t-blue-600">
                                <div className="px-4 py-2 border-b border-gray-50 mb-1">
                                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">Signed in as</p>
                                    <p className="text-xs font-black text-gray-800 truncate">{user.name}</p>
                                </div>
                                <Link to="/profile" className="block px-4 py-2 text-xs text-gray-600 hover:bg-blue-50 hover:text-blue-600 font-bold uppercase tracking-wide">My Profile</Link>
                                <Link to="/myorders" className="block px-4 py-2 text-xs text-gray-600 hover:bg-blue-50 hover:text-blue-600 font-bold uppercase tracking-wide">My Orders</Link>
                                {(user.role === 'Admin' || user.role === 'Manager') && (
                                    <Link to="/dashboard" className="block px-4 py-2 text-xs text-blue-600 hover:bg-blue-50 font-black border-t mt-1 pt-1 italic uppercase tracking-wide">Dashboard</Link>
                                )}
                                <button onClick={handleLogout} className="w-full text-left px-4 py-2 text-xs text-red-600 hover:bg-red-50 font-black border-t mt-1 uppercase tracking-wide">Logout</button>
                            </div>
                        </div>
                    ) : (
                        <Link to="/login" className="bg-blue-600 text-white px-8 py-2.5 rounded-full font-black text-xs uppercase tracking-widest shadow-md hover:bg-blue-700 transition-all active:scale-95">
                            LOGIN
                        </Link>
                    )}
                </div>
            </div>
        </header>
    );
};

export default Header;

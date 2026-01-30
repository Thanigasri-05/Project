import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { FaStar, FaShoppingCart, FaArrowLeft, FaHeart } from 'react-icons/fa';

const ProductPage = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchProduct = async () => {
            try {
                const { data } = await axios.get(`http://localhost:5000/api/products/${id}`);
                setProduct(data);
                setLoading(false);
            } catch (err) {
                setError(err.response && err.response.data.message ? err.response.data.message : err.message);
                setLoading(false);
            }
        };
        fetchProduct();
    }, [id]);

    const handleAddToCart = () => {
        addToCart({ ...product, quantity: 1 });
        alert('Added to cart!');
    };

    if (loading) return (
        <div className="flex flex-col items-center justify-center py-40 min-h-screen bg-white">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <div className="text-gray-400 font-black uppercase tracking-widest text-[10px]">Loading Item Details...</div>
        </div>
    );

    if (error) return <div className="text-center py-40 text-red-600 font-bold uppercase">{error}</div>;

    const formattedImage = product.imageUrl
        ? (product.imageUrl.startsWith('http') ? product.imageUrl : `http://localhost:5000${product.imageUrl}`)
        : 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80';

    return (
        <div className="bg-white min-h-screen pb-20">
            <div className="container mx-auto px-4 py-12 max-w-6xl">
                <Link to="/" className="inline-flex items-center gap-2 text-gray-400 hover:text-blue-600 mb-12 font-bold uppercase text-[10px] tracking-[0.2em] transition-colors">
                    <FaArrowLeft /> Back to Gallery
                </Link>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                    {/* Product Image */}
                    <div className="bg-gray-50 rounded-[3rem] p-12 flex items-center justify-center relative overflow-hidden group">
                        <img
                            src={formattedImage}
                            alt={product.name}
                            className="max-w-full max-h-[450px] object-contain group-hover:scale-105 transition-transform duration-700"
                            onError={(e) => { e.target.src = 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80' }}
                        />
                        <button
                            onClick={() => toggleWishlist(product)}
                            className={`absolute top-8 left-8 p-4 rounded-2xl shadow-xl transition-all active:scale-95 ${isInWishlist(product._id) ? 'bg-red-500 text-white' : 'bg-white text-gray-400 hover:text-red-500'}`}
                        >
                            <FaHeart size={20} className={isInWishlist(product._id) ? 'fill-current' : ''} />
                        </button>
                    </div>

                    {/* Product Details */}
                    <div className="flex flex-col">
                        <span className="text-blue-600 font-black uppercase tracking-[0.3em] text-[10px] mb-4 bg-blue-50 px-4 py-1.5 rounded-full self-start">{product.category}</span>
                        <h1 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 tracking-tighter uppercase leading-tight">{product.name}</h1>

                        <div className="flex items-center gap-4 mb-8">
                            <div className="flex text-blue-600 gap-1">
                                {[...Array(5)].map((_, i) => (
                                    <FaStar key={i} size={14} className={i < Math.floor(product.rating || 0) ? 'fill-current' : 'text-gray-200'} />
                                ))}
                            </div>
                            <span className="text-gray-400 font-bold uppercase text-[10px] tracking-widest">{product.numReviews} Certified Reviews</span>
                        </div>

                        <p className="text-5xl font-black text-gray-900 mb-8 tracking-tighter">₹{product.price * 80}</p>

                        <div className="border-t border-gray-100 py-8 mb-8">
                            <p className="text-gray-500 leading-relaxed font-medium">
                                {product.description}
                            </p>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 mb-8">
                            <button
                                onClick={handleAddToCart}
                                disabled={product.quantity <= 0}
                                className={`flex-[2] flex items-center justify-center gap-3 py-5 px-10 rounded-2xl font-black uppercase text-xs tracking-[0.2em] transition-all shadow-xl ${product.quantity > 0
                                    ? 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95 shadow-blue-200'
                                    : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                    }`}
                            >
                                <FaShoppingCart size={16} /> {product.quantity > 0 ? 'Buy Now' : 'Out of Stock'}
                            </button>
                        </div>

                        <div className="flex items-center gap-3">
                            <div className={`w-2 h-2 rounded-full ${product.quantity > 0 ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></div>
                            <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">
                                {product.quantity > 0 ? `In Stock - ${product.quantity} Items Remaining` : 'Currently Unavailable'}
                            </span>
                        </div>
                    </div>
                </div>

                {/* Reviews Section */}
                <div className="mt-24 border-t border-gray-100 pt-20">
                    <h2 className="text-3xl font-black text-gray-900 mb-12 uppercase tracking-tighter">Community Feedback</h2>
                    {product.reviews.length === 0 ? (
                        <div className="bg-gray-50 rounded-[2rem] p-12 text-center border border-dashed border-gray-200">
                            <p className="text-gray-400 font-medium italic">This curated item hasn't been reviewed yet. Be the first to share your experience!</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {product.reviews.map(review => (
                                <div key={review._id} className="bg-white p-8 rounded-[2rem] border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                                    <div className="flex items-center justify-between mb-4">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center font-black text-xs">
                                                {review.name.charAt(0)}
                                            </div>
                                            <span className="font-bold text-gray-900 text-sm">{review.name}</span>
                                        </div>
                                        <div className="flex text-blue-600 text-xs">
                                            {[...Array(5)].map((_, i) => (
                                                <FaStar key={i} className={i < review.rating ? 'fill-current' : 'text-gray-200'} />
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-gray-500 italic text-sm leading-relaxed">"{review.comment}"</p>
                                    <p className="text-gray-300 text-[9px] font-bold uppercase tracking-widest mt-6">{new Date(review.createdAt).toLocaleDateString()}</p>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default ProductPage;

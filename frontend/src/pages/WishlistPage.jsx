import { Link } from 'react-router-dom';
import { FaHeart, FaChevronLeft, FaTrash, FaShoppingCart } from 'react-icons/fa';
import { useWishlist } from '../context/WishlistContext';
import { useCart } from '../context/CartContext';

const WishlistPage = () => {
    const { wishlistItems, removeFromWishlist } = useWishlist();
    const { addToCart } = useCart();

    const handleMoveToCart = (product) => {
        addToCart(product, 1);
        removeFromWishlist(product._id);
    };

    return (
        <div className="bg-white min-h-screen pb-20">
            <div className="container mx-auto px-4 py-12">
                <div className="flex items-center gap-4 mb-12">
                    <Link to="/" className="p-3 bg-gray-50 hover:bg-blue-50 hover:text-blue-600 rounded-2xl transition-all shadow-sm">
                        <FaChevronLeft size={14} />
                    </Link>
                    <div>
                        <h1 className="text-3xl font-black text-gray-900 flex items-center gap-3 uppercase tracking-tighter">
                            <FaHeart className="text-red-500" />
                            My Wishlist
                        </h1>
                        <p className="text-gray-400 font-bold text-[10px] uppercase tracking-widest mt-1">
                            {wishlistItems.length} items saved for later
                        </p>
                    </div>
                </div>

                {wishlistItems.length === 0 ? (
                    <div className="bg-gray-50 rounded-[3rem] p-20 text-center border-2 border-dashed border-gray-200">
                        <div className="w-24 h-24 bg-red-50 text-red-500 rounded-full flex items-center justify-center mx-auto mb-8 shadow-inner">
                            <FaHeart size={40} />
                        </div>
                        <h2 className="text-3xl font-black text-gray-900 mb-4 uppercase tracking-tight">Your wishlist is empty</h2>
                        <p className="text-gray-500 mb-10 max-w-sm mx-auto font-medium">
                            Save items that you like to review them anytime and easily move them to the cart later.
                        </p>
                        <Link
                            to="/"
                            className="inline-block bg-blue-600 text-white px-10 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-blue-700 transition-all shadow-xl active:scale-95"
                        >
                            Explore Our Collection
                        </Link>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {wishlistItems.map((product) => (
                            <div key={product._id} className="group flex flex-col bg-white border border-gray-100 rounded-3xl overflow-hidden hover:shadow-2xl hover:shadow-blue-900/10 transition-all duration-500">
                                <div className="aspect-square bg-gray-50 p-8 flex items-center justify-center relative overflow-hidden">
                                    <Link to={`/product/${product._id}`} className="w-full h-full">
                                        <img
                                            src={product.imageUrl || 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80'}
                                            alt={product.name}
                                            className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700"
                                        />
                                    </Link>
                                    <button
                                        onClick={() => removeFromWishlist(product._id)}
                                        className="absolute top-4 right-4 p-2.5 bg-white text-gray-400 hover:text-red-500 rounded-full shadow-md transition-all active:scale-90"
                                        title="Remove from Wishlist"
                                    >
                                        <FaTrash size={12} />
                                    </button>
                                </div>
                                <div className="p-6">
                                    <p className="text-[10px] text-blue-600 font-black uppercase tracking-widest mb-2">{product.category}</p>
                                    <h3 className="text-base font-bold text-gray-900 group-hover:text-blue-600 transition-colors mb-4 line-clamp-1">{product.name}</h3>
                                    <div className="flex flex-col gap-4 mt-auto pt-4 border-t border-gray-50">
                                        <div className="flex items-center justify-between">
                                            <span className="text-xl font-black text-gray-900">₹{product.price * 80}</span>
                                        </div>
                                        <button
                                            onClick={() => handleMoveToCart(product)}
                                            className="w-full bg-blue-600 text-white py-3 rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-700 transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2"
                                        >
                                            <FaShoppingCart size={12} />
                                            Move to Cart
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default WishlistPage;

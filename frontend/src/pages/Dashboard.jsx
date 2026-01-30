import { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FaBox, FaPlus, FaTrash, FaEdit, FaShoppingBag } from 'react-icons/fa';

const Dashboard = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    // Form State
    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        name: '', price: '', category: '', description: '', quantity: '', image: ''
    });
    const [editId, setEditId] = useState(null);

    const fetchData = async () => {
        try {
            setLoading(true);
            const { data } = await axios.get('http://localhost:5000/api/products');
            setProducts(data.products);
            setLoading(false);
        } catch (error) {
            console.error(error);
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const config = { headers: { Authorization: `Bearer ${user.token}` } };

        try {
            if (editId) {
                await axios.put(`http://localhost:5000/api/products/${editId}`, formData, config);
            } else {
                await axios.post('http://localhost:5000/api/products', formData, config);
            }
            setShowForm(false);
            setEditId(null);
            setFormData({ name: '', price: '', category: '', description: '', quantity: '', image: '' });
            fetchData();
        } catch (error) {
            alert(error.response?.data?.message || 'Something went wrong');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this item from inventory?')) {
            const config = { headers: { Authorization: `Bearer ${user.token}` } };
            try {
                await axios.delete(`http://localhost:5000/api/products/${id}`, config);
                fetchData();
            } catch (error) {
                alert(error.response?.data?.message || 'Delete failed');
            }
        }
    };

    const handleEdit = (product) => {
        setEditId(product._id);
        setFormData({
            name: product.name,
            price: product.price,
            category: product.category,
            description: product.description,
            quantity: product.quantity,
            image: product.imageUrl
        });
        setShowForm(true);
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const categories = ['Mobiles', 'Electronics', "Men's Fashion", "Women's Fashion", 'Home & Kitchen', 'Deals'];

    if (loading && products.length === 0) return (
        <div className="flex flex-col items-center justify-center py-40 min-h-screen bg-white">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mb-4"></div>
            <div className="text-gray-400 font-black uppercase tracking-widest text-[10px]">Accessing Admin Panel...</div>
        </div>
    );

    return (
        <div className="bg-[#f8fafc] min-h-screen pb-20">
            {/* Admin Header */}
            <div className="bg-white border-b border-gray-100 py-12 mb-12">
                <div className="container mx-auto px-4 max-w-7xl flex flex-col md:flex-row justify-between items-center gap-8">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="bg-blue-600 p-2 rounded-xl text-white shadow-lg shadow-blue-200">
                                <FaBox size={20} />
                            </div>
                            <h1 className="text-4xl font-black text-gray-900 tracking-tighter uppercase">Inventory <span className="text-blue-600">Control</span></h1>
                        </div>
                        <p className="text-gray-400 font-bold text-[10px] uppercase tracking-[0.2em]">Manage your global marketplace from here</p>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="bg-white border border-gray-100 px-6 py-4 rounded-3xl shadow-sm text-center">
                            <p className="text-gray-400 text-[9px] font-black uppercase tracking-widest mb-1">Total Items</p>
                            <p className="text-2xl font-black text-gray-900 leading-none">{products.length}</p>
                        </div>
                        <button
                            onClick={() => { setShowForm(!showForm); setEditId(null); setFormData({ name: '', price: '', category: '', description: '', quantity: '', image: '' }); }}
                            className="bg-blue-600 text-white h-16 px-10 rounded-2xl font-black text-xs uppercase tracking-widest flex items-center gap-3 hover:bg-blue-700 transition shadow-xl shadow-blue-100 active:scale-95"
                        >
                            {showForm && !editId ? 'Cancel' : <><FaPlus size={14} /> New Product</>}
                        </button>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 max-w-7xl">
                {/* Add/Edit Form Section */}
                {showForm && (
                    <div className="mb-16 animate-in slide-in-from-top duration-500">
                        <div className="bg-white rounded-[3rem] shadow-2xl shadow-blue-900/5 border border-gray-100 p-12 overflow-hidden relative">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50/50 rounded-full blur-3xl -mr-32 -mt-32"></div>

                            <h2 className="text-2xl font-black text-gray-900 mb-10 uppercase tracking-tighter flex items-center gap-3">
                                {editId ? <><FaEdit className="text-blue-600" /> Modify Listing</> : <><FaPlus className="text-blue-600" /> Create Listing</>}
                            </h2>

                            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-10 relative z-10">
                                {/* Left Column: Info */}
                                <div className="md:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Product Title</label>
                                        <input
                                            type="text" className="w-full bg-gray-50 border-none px-5 py-4 rounded-2xl text-sm font-bold focus:ring-2 ring-blue-500 transition-all"
                                            value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Price (₹)</label>
                                        <input
                                            type="number" className="w-full bg-gray-50 border-none px-5 py-4 rounded-2xl text-sm font-bold focus:ring-2 ring-blue-500 transition-all"
                                            value={formData.price} onChange={(e) => setFormData({ ...formData, price: e.target.value })} required
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Category</label>
                                        <select
                                            className="w-full bg-gray-50 border-none px-5 py-4 rounded-2xl text-sm font-bold focus:ring-2 ring-blue-500 transition-all appearance-none"
                                            value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} required
                                        >
                                            <option value="">Select Category</option>
                                            {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                        </select>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Inventory Count</label>
                                        <input
                                            type="number" className="w-full bg-gray-50 border-none px-5 py-4 rounded-2xl text-sm font-bold focus:ring-2 ring-blue-500 transition-all"
                                            value={formData.quantity} onChange={(e) => setFormData({ ...formData, quantity: e.target.value })} required
                                        />
                                    </div>
                                    <div className="md:col-span-2 space-y-2">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Description</label>
                                        <textarea
                                            className="w-full bg-gray-50 border-none px-5 py-4 rounded-2xl text-sm font-medium focus:ring-2 ring-blue-500 transition-all" rows="4"
                                            value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} required
                                        ></textarea>
                                    </div>
                                </div>

                                {/* Right Column: Image Preview */}
                                <div className="md:col-span-4 flex flex-col gap-6">
                                    <div className="space-y-2">
                                        <label className="text-[10px] font-black text-gray-400 uppercase tracking-widest ml-1">Thumbnail Overlay</label>
                                        <div className="aspect-square bg-gray-50 rounded-[2rem] border-2 border-dashed border-gray-200 flex items-center justify-center overflow-hidden group">
                                            {formData.image ? (
                                                <img src={formData.image} alt="Preview" className="w-full h-full object-contain p-4 group-hover:scale-110 transition-transform duration-500" />
                                            ) : (
                                                <FaBox className="text-gray-200" size={48} />
                                            )}
                                        </div>
                                    </div>
                                    <input
                                        type="text" placeholder="Paste Image URL..." className="w-full bg-gray-50 border-none px-5 py-4 rounded-2xl text-[11px] font-mono focus:ring-2 ring-blue-500 transition-all"
                                        value={formData.image} onChange={(e) => setFormData({ ...formData, image: e.target.value })}
                                    />
                                </div>

                                <div className="md:col-span-12 flex justify-end gap-4 mt-4">
                                    <button
                                        type="button" onClick={() => setShowForm(false)}
                                        className="px-8 py-4 rounded-xl text-xs font-black uppercase tracking-widest text-gray-400 hover:text-gray-900 transition-colors"
                                    > Cancel </button>
                                    <button type="submit" className="bg-blue-600 text-white px-12 py-4 rounded-xl font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-100 hover:bg-blue-700 transition active:scale-95">
                                        {editId ? 'Authorize Update' : 'Publish Product'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                )}

                {/* Data Grid */}
                <div className="bg-white rounded-[3rem] shadow-xl shadow-blue-900/5 border border-gray-100 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50/50">
                                <tr>
                                    <th className="px-10 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Product Details</th>
                                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest">Meta Category</th>
                                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Unit Price</th>
                                    <th className="px-8 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest text-center">Stock Level</th>
                                    <th className="px-10 py-6 text-[10px] font-black text-gray-400 uppercase tracking-widest text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-50">
                                {products.map((p) => (
                                    <tr key={p._id} className="group hover:bg-blue-50/30 transition-colors">
                                        <td className="px-10 py-6">
                                            <div className="flex items-center gap-6">
                                                <div className="w-16 h-16 bg-gray-50 rounded-2xl p-2 flex items-center justify-center border border-gray-100 group-hover:bg-white transition-colors">
                                                    <img src={p.imageUrl} alt={p.name} className="max-w-full max-h-full object-contain" />
                                                </div>
                                                <div>
                                                    <p className="font-black text-gray-900 leading-tight uppercase text-sm mb-1">{p.name}</p>
                                                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest line-clamp-1 max-w-[200px]">{p.description}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-8 py-6">
                                            <span className="text-[10px] font-black text-blue-600 bg-blue-50 px-4 py-1.5 rounded-full uppercase tracking-widest">
                                                {p.category}
                                            </span>
                                        </td>
                                        <td className="px-8 py-6 text-center">
                                            <p className="text-lg font-black text-gray-900 tracking-tighter leading-none">₹{p.price * 80}</p>
                                            <p className="text-[9px] text-gray-400 font-bold uppercase mt-1">Converted</p>
                                        </td>
                                        <td className="px-8 py-6 text-center">
                                            <div className="inline-flex flex-col items-center">
                                                <span className={`text-xs font-black uppercase tracking-widest ${p.quantity > 10 ? 'text-green-600' : 'text-rose-500'}`}>
                                                    {p.quantity} Units
                                                </span>
                                                <div className="w-20 h-1 bg-gray-100 rounded-full mt-2 overflow-hidden">
                                                    <div
                                                        className={`h-full rounded-full transition-all duration-1000 ${p.quantity > 10 ? 'bg-green-500' : 'bg-rose-500'}`}
                                                        style={{ width: `${Math.min((p.quantity / 50) * 100, 100)}%` }}
                                                    ></div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-10 py-6 text-right">
                                            <div className="flex justify-end gap-3 transition-opacity">
                                                <button
                                                    onClick={() => handleEdit(p)}
                                                    className="w-10 h-10 rounded-xl bg-white border border-gray-100 text-blue-600 flex items-center justify-center hover:bg-blue-600 hover:text-white transition shadow-sm"
                                                    title="Edit Listing"
                                                >
                                                    <FaEdit size={14} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(p._id)}
                                                    className="w-10 h-10 rounded-xl bg-white border border-gray-100 text-rose-500 flex items-center justify-center hover:bg-rose-500 hover:text-white transition shadow-sm"
                                                    title="Delete Listing"
                                                >
                                                    <FaTrash size={14} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                    {products.length === 0 && (
                        <div className="py-32 text-center">
                            <FaBox className="mx-auto text-gray-100 mb-6" size={80} />
                            <h3 className="text-2xl font-black text-gray-900 uppercase tracking-tighter">Your Warehouse is Empty</h3>
                            <p className="text-gray-400 font-medium">Click the button above to add your first premium product.</p>
                        </div>
                    )
                    }
                </div>
            </div>
        </div>
    );
};

export default Dashboard;

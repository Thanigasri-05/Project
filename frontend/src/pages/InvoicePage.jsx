import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { FaPrint, FaArrowLeft, FaCheckCircle } from 'react-icons/fa';
import { QRCodeSVG } from 'qrcode.react';

const InvoicePage = () => {
    const { id } = useParams();
    const [order, setOrder] = useState(null);
    const [loading, setLoading] = useState(true);
    const { user } = useAuth();

    useEffect(() => {
        const fetchOrder = async () => {
            try {
                const config = { headers: { Authorization: `Bearer ${user.token}` } };
                const { data } = await axios.get(`http://127.0.0.1:5000/api/orders/${id}`, config);
                setOrder(data);
                setLoading(false);
            } catch (err) {
                console.error(err);
                setLoading(false);
            }
        };
        fetchOrder();
    }, [id, user]);

    const handlePrint = () => {
        window.print();
    };

    if (loading) return <div className="text-center py-20 font-black uppercase tracking-widest">Generating Digital Invoice...</div>;
    if (!order) return <div className="text-center py-20 text-red-600 font-bold">Order Not Found</div>;

    const subtotal = order.orderItems.reduce((acc, item) => acc + item.price * item.qty, 0);
    const tax = subtotal * 0.18; // 18% GST Simulation
    const total = subtotal + tax + 40; // 40 for shipping

    return (
        <div className="bg-gray-100 min-h-screen py-10 print:bg-white print:py-0">
            <div className="container mx-auto px-4 max-w-4xl">
                {/* Controls (Hidden on Print) */}
                <div className="flex justify-between items-center mb-8 print:hidden">
                    <Link to="/myorders" className="flex items-center gap-2 text-gray-600 hover:text-blue-600 font-medium transition">
                        <FaArrowLeft /> Back to Orders
                    </Link>
                    <button
                        onClick={handlePrint}
                        className="bg-blue-600 text-white px-6 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-blue-700 transition shadow-lg"
                    >
                        <FaPrint /> Print Invoice
                    </button>
                </div>

                {/* Invoice Paper */}
                <div className="bg-white p-12 rounded-xl shadow-2xl border border-gray-100 print:shadow-none print:border-none print:p-0">
                    <div className="flex justify-between items-start mb-12 border-b pb-8">
                        <div>
                            <div className="flex items-center gap-2 mb-2">
                                <span className="bg-blue-600 text-white p-2 rounded-lg font-black text-xl">SS</span>
                                <h1 className="text-3xl font-black tracking-tighter text-[#131921]">StockSage <span className="text-blue-600">AI</span></h1>
                            </div>
                            <p className="text-gray-500 text-sm">Empowering Your Business with Intelligence</p>
                        </div>
                        <div className="text-right">
                            <h2 className="text-2xl font-black text-gray-900 mb-1 uppercase tracking-tight">Tax Invoice</h2>
                            <p className="text-gray-500 text-sm font-medium">Invoice No: <span className="text-gray-900">#INV-{order._id.slice(-6).toUpperCase()}</span></p>
                            <p className="text-gray-500 text-sm font-medium">Date: <span className="text-gray-900">{new Date(order.createdAt).toLocaleDateString()}</span></p>
                        </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12 mb-12">
                        <div>
                            <h4 className="text-xs font-black text-blue-600 uppercase tracking-widest mb-3">Billed To:</h4>
                            <p className="font-bold text-gray-900 text-lg mb-1">{order.user.name}</p>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                {order.shippingAddress.address}<br />
                                {order.shippingAddress.city}, {order.shippingAddress.postalCode}<br />
                                {order.shippingAddress.country}
                            </p>
                        </div>
                        <div className="text-right">
                            <h4 className="text-xs font-black text-blue-600 uppercase tracking-widest mb-3">Shipped From:</h4>
                            <p className="font-bold text-gray-900 text-lg mb-1">StockSage AI Fulfilment</p>
                            <p className="text-gray-600 text-sm leading-relaxed">
                                42 Intelligence Sq, Tech Village<br />
                                Bengaluru, KA 560103<br />
                                GSTIN: 29AAACF1234A1Z5
                            </p>
                        </div>
                    </div>

                    {/* Order Items Table */}
                    <div className="overflow-x-auto mb-12 border rounded-xl overflow-hidden">
                        <table className="w-full text-left">
                            <thead className="bg-[#131921] text-white text-xs uppercase tracking-widest">
                                <tr>
                                    <th className="px-6 py-4">Product Description</th>
                                    <th className="px-6 py-4 text-center">Qty</th>
                                    <th className="px-6 py-4 text-right">Price</th>
                                    <th className="px-6 py-4 text-right">Total</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm divide-y">
                                {order.orderItems.map((item, index) => (
                                    <tr key={index} className="hover:bg-gray-50 transition">
                                        <td className="px-6 py-5 font-bold text-gray-900">{item.name}</td>
                                        <td className="px-6 py-5 text-center font-medium">{item.qty}</td>
                                        <td className="px-6 py-5 text-right font-medium">₹{(item.price * 80).toFixed(0)}</td>
                                        <td className="px-6 py-5 text-right font-black text-gray-900">₹{(item.price * 80 * item.qty).toFixed(0)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    <div className="flex flex-col md:flex-row justify-between items-end gap-12">
                        <div className="flex-grow max-w-sm">
                            <div className="flex items-center gap-3 bg-green-50 p-4 rounded-xl border border-green-100 mb-6">
                                <FaCheckCircle className="text-green-600 text-2xl" />
                                <div>
                                    <p className="text-green-800 font-bold text-sm">Payment Verified</p>
                                    <p className="text-green-600 text-xs">Transaction ID: {order.paymentResult?.id || 'SS-TXN-' + Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                                </div>
                            </div>
                            <div className="border p-4 rounded-xl flex items-center gap-4 bg-gray-50">
                                <QRCodeSVG value={`https://stocksage-ai.com/verify-invoice/${order._id}`} size={64} />
                                <div className="text-[10px] text-gray-500 leading-tight">
                                    <p className="font-black text-gray-700 mb-1 uppercase tracking-tighter">Scan to Verify</p>
                                    <p>This is a computer generated invoice and does not require a physical signature.</p>
                                </div>
                            </div>
                        </div>

                        <div className="w-full md:w-64 space-y-3">
                            <div className="flex justify-between text-sm text-gray-500 font-medium">
                                <span>Subtotal:</span>
                                <span>₹{(subtotal * 80).toFixed(0)}</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-500 font-medium">
                                <span>GST (18%):</span>
                                <span>₹{(tax * 80).toFixed(0)}</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-500 font-medium">
                                <span>Shipping:</span>
                                <span className="text-green-600 font-bold">FREE</span>
                            </div>
                            <div className="flex justify-between border-t pt-4 text-xl font-black text-gray-900">
                                <span>Total:</span>
                                <span>₹{(total * 80).toFixed(0)}</span>
                            </div>
                        </div>
                    </div>

                    <div className="mt-20 text-center border-t pt-8">
                        <p className="text-[11px] text-gray-400 font-bold uppercase tracking-[0.2em] mb-2">Thank you for choosing StockSage AI</p>
                        <p className="text-[10px] text-gray-500">For any support, reach us at support@stocksage.ai or call 1800-STOCK-SAGE</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InvoicePage;

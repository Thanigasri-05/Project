import { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [role, setRole] = useState('Viewer');
    const [securityCode, setSecurityCode] = useState('');
    const [message, setMessage] = useState(null);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);

    const { register, user } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const redirect = location.state?.from || '/';

    useEffect(() => {
        if (user && !success) {
            navigate(redirect);
        }
    }, [navigate, user, redirect, success]);

    const submitHandler = async (e) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            setMessage('Passwords do not match');
        } else {
            setMessage(null);
            const result = await register(name, email, password, role, securityCode);
            if (!result.success) {
                setError(result.error);
            } else {
                if (result.isPending) {
                    setSuccess(true); // Treat pending as distinct success
                    alert(result.message); // Simple alert for now or updated UI
                } else {
                    setSuccess(true);
                }

                setTimeout(() => {
                    if (!result.isPending) navigate(redirect);
                    else navigate('/login');
                }, 2000);
            }
        }
    };

    return (
        <div className="flex justify-center items-center min-h-[80vh] bg-gray-50 py-12">
            <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-10 border border-gray-100">
                <h2 className="text-3xl font-black text-center text-gray-900 mb-8 uppercase tracking-tighter">Create Account</h2>

                {error && <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm font-bold mb-6 text-center">{error}</div>}
                {message && <div className="bg-red-50 text-red-600 px-4 py-3 rounded-lg text-sm font-bold mb-6 text-center">{message}</div>}
                {success && <div className="bg-green-50 text-green-600 px-4 py-3 rounded-lg text-sm font-bold mb-6 text-center">Registration Successful! Redirecting...</div>}

                <form onSubmit={submitHandler} className="space-y-6">
                    <div>
                        <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2" htmlFor="name">Full Name</label>
                        <input
                            className="w-full p-4 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-bold text-gray-800 transition"
                            id="name" type="text" placeholder="John Doe"
                            value={name} onChange={(e) => setName(e.target.value)} required
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2" htmlFor="email">Email Address</label>
                        <input
                            className="w-full p-4 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-bold text-gray-800 transition"
                            id="email" type="email" placeholder="john@example.com"
                            value={email} onChange={(e) => setEmail(e.target.value)} required
                        />
                    </div>

                    <div>
                        <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2">Role</label>
                        <select
                            value={role} onChange={(e) => setRole(e.target.value)}
                            className="w-full p-4 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-bold text-gray-800 transition appearance-none"
                        >
                            <option value="Viewer">Viewer (Customer)</option>
                            <option value="Agent">Agent</option>
                            <option value="Manager">Manager</option>
                            <option value="Admin">Admin</option>
                        </select>
                    </div>

                    {role === 'Admin' && (
                        <div className="animate-in fade-in slide-in-from-top-2 duration-300">
                            <label className="block text-xs font-black text-red-500 uppercase tracking-widest mb-2">Security Code</label>
                            <input
                                className="w-full p-4 bg-red-50 border border-red-200 rounded-lg focus:ring-2 focus:ring-red-500 outline-none font-bold text-red-800 transition placeholder:text-red-300"
                                type="password" placeholder="Enter 4-digit Code"
                                value={securityCode} onChange={(e) => setSecurityCode(e.target.value)}
                            />
                        </div>
                    )}

                    <div>
                        <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2" htmlFor="password">Password</label>
                        <input
                            className="w-full p-4 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-bold text-gray-800 transition"
                            id="password" type="password" placeholder="••••••••"
                            value={password} onChange={(e) => setPassword(e.target.value)} required
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-black text-gray-400 uppercase tracking-widest mb-2" htmlFor="confirmPassword">Confirm Password</label>
                        <input
                            className="w-full p-4 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-bold text-gray-800 transition"
                            id="confirmPassword" type="password" placeholder="••••••••"
                            value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required
                        />
                    </div>

                    <button
                        className="w-full bg-blue-600 text-white font-black py-4 rounded-lg hover:bg-blue-700 transition transform hover:scale-[1.02] shadow-lg uppercase tracking-widest"
                        type="submit"
                    >
                        Register
                    </button>
                </form>

                <div className="mt-8 text-center">
                    <p className="text-gray-500 text-sm font-medium">
                        Already have an account?{' '}
                        <Link to="/login" className="text-blue-600 hover:underline font-bold">Login</Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;

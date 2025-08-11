import React, { useState, useEffect, createContext, useContext } from 'react';

// --- ICONS ---
const BookOpenIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>;
const HistoryIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M12 8v4l2 2"/></svg>;
const LogInIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4"/><polyline points="10 17 15 12 10 7"/><line x1="15" x2="3" y1="12" y2="12"/></svg>;
const LogOutIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" x2="9" y1="12" y2="12"/></svg>;
const ArrowRightIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>;
const CheckCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>;
const XCircleIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/></svg>;
const BrainIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.5 2A2.5 2.5 0 0 1 12 4.5v0A2.5 2.5 0 0 1 9.5 7h-3A2.5 2.5 0 0 1 4 4.5v0A2.5 2.5 0 0 1 6.5 2h3Z"/><path d="M14.5 2A2.5 2.5 0 0 0 12 4.5v0A2.5 2.5 0 0 0 14.5 7h3A2.5 2.5 0 0 0 20 4.5v0A2.5 2.5 0 0 0 17.5 2h-3Z"/><path d="M4.2 7.5A2.5 2.5 0 0 0 2 10v0a2.5 2.5 0 0 0 2.5 2.5h3A2.5 2.5 0 0 0 10 10v0a2.5 2.5 0 0 0-2.5-2.5h-3Z"/><path d="M19.8 7.5A2.5 2.5 0 0 1 22 10v0a2.5 2.5 0 0 1-2.5 2.5h-3A2.5 2.5 0 0 1 14 10v0a2.5 2.5 0 0 1 2.5-2.5h3Z"/><path d="M6.5 12.5A2.5 2.5 0 0 0 4 15v0a2.5 2.5 0 0 0 2.5 2.5h3A2.5 2.5 0 0 0 12 15v0a2.5 2.5 0 0 0-2.5-2.5h-3Z"/><path d="M17.5 12.5A2.5 2.5 0 0 1 15 15v0a2.5 2.5 0 0 1-2.5 2.5h-3A2.5 2.5 0 0 1 7 15v0a2.5 2.5 0 0 1 2.5-2.5h3Z"/><path d="M10 17.5a2.5 2.5 0 0 1 2.5 2.5v0a2.5 2.5 0 0 1-2.5 2.5h-3A2.5 2.5 0 0 1 4.5 20v0a2.5 2.5 0 0 1 2.5-2.5h3Z"/><path d="M14 17.5a2.5 2.5 0 0 0 2.5 2.5v0a2.5 2.5 0 0 0 2.5-2.5h-3A2.5 2.5 0 0 0 14 17.5Z"/></svg>;
const AwardIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"/><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"/></svg>;
const ShieldIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>;
const TrashIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>;
const UserIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>;
const TrophyIcon = () => <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>;

// --- API HELPER ---
const API_URL = 'http://localhost:3001/api';

// --- AUTHENTICATION CONTEXT ---
const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (token && storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, [token]);

    const login = async (credentials) => {
        try {
            const response = await fetch(`${API_URL}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(credentials),
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || 'Login failed');
            
            localStorage.setItem('token', data.token);
            localStorage.setItem('user', JSON.stringify(data.user));
            setToken(data.token);
            setUser(data.user);
            return { success: true };
        } catch (error) {
            return { success: false, message: error.message };
        }
    };

    const register = async (userData) => {
         try {
            const response = await fetch(`${API_URL}/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(userData),
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || 'Registration failed');
            return await login(userData);
        } catch (error) {
            return { success: false, message: error.message };
        }
    };
    
    const logout = () => {
        setUser(null);
        setToken(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
    };
    
    const authInfo = { user, token, login, register, logout, isAuthenticated: !!user };

    return (
        <AuthContext.Provider value={authInfo}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

const useAuth = () => useContext(AuthContext);

// --- LAYOUT COMPONENTS ---
const Navbar = ({ setPage }) => {
    const { user, isAuthenticated, logout } = useAuth();
    
    const handleLogout = () => {
        logout();
        setPage('home');
    };

    return (
        <nav className="bg-white/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div className="flex items-center">
                        <a href="#" onClick={() => setPage(isAuthenticated ? 'dashboard' : 'home')} className="text-2xl font-bold text-teal-600">Testify</a>
                    </div>
                    <div className="flex items-center space-x-4">
                        {isAuthenticated ? (
                            <>
                                {user.role === 'admin' && (
                                    <a href="#" onClick={() => setPage('admin')} className="flex items-center space-x-2 text-gray-600 hover:text-teal-600"><ShieldIcon /><span>Admin</span></a>
                                )}
                                <a href="#" onClick={() => setPage('dashboard')} className="flex items-center space-x-2 text-gray-600 hover:text-teal-600"><BookOpenIcon /><span>Quizzes</span></a>
                                <a href="#" onClick={() => setPage('history')} className="flex items-center space-x-2 text-gray-600 hover:text-teal-600"><HistoryIcon /><span>History</span></a>
                                <a href="#" onClick={() => setPage('profile')} className="flex items-center space-x-2 text-gray-600 hover:text-teal-600"><UserIcon /><span>Profile</span></a>
                                <button onClick={handleLogout} className="flex items-center space-x-2 bg-teal-100 text-teal-700 px-3 py-2 rounded-md text-sm font-medium hover:bg-teal-200"><LogOutIcon /><span>Logout</span></button>
                            </>
                        ) : (
                            <button onClick={() => setPage('auth')} className="flex items-center space-x-2 bg-teal-600 text-white px-4 py-2 rounded-md text-sm font-medium hover:bg-teal-700"><LogInIcon /><span>Login / Sign Up</span></button>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

const Footer = () => (
    <footer className="bg-white border-t mt-auto">
        <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 text-center text-gray-500">
            <p>&copy; {new Date().getFullYear()} Testify. All rights reserved.</p>
        </div>
    </footer>
);

// --- PAGE COMPONENTS ---
const AnimatedHomePage = ({ setPage }) => {
    const [visible, setVisible] = useState(false);
    useEffect(() => {
        const timer = setTimeout(() => setVisible(true), 100);
        return () => clearTimeout(timer);
    }, []);

    const FeatureCard = ({ icon, title, delay, children }) => (
        <div className={`bg-white p-6 rounded-lg shadow-lg transition-all duration-500 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`} style={{ transitionDelay: `${delay}ms`}}>
            <div className="flex items-center justify-center h-12 w-12 rounded-md bg-teal-500 text-white mb-4">
                {icon}
            </div>
            <h3 className="text-lg font-medium text-gray-900">{title}</h3>
            <p className="mt-2 text-base text-gray-500">{children}</p>
        </div>
    );

    return (
        <div className="flex-grow flex flex-col items-center justify-center bg-gray-50 overflow-hidden relative">
            <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"></div>
            <div className="text-center p-8 z-10">
                <h1 className={`text-5xl md:text-6xl font-extrabold text-gray-900 transition-all duration-700 ease-out ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                    Welcome to <span className="text-teal-600">Testify</span>
                </h1>
                <p className={`mt-4 max-w-2xl mx-auto text-lg text-gray-600 transition-all duration-700 ease-out delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
                    Sharpen your skills and prove your expertise. Our platform offers a wide range of quizzes to help you learn and grow.
                </p>
                <div className={`mt-8 transition-all duration-700 ease-out delay-300 ${visible ? 'opacity-100 scale-100' : 'opacity-0 scale-90'}`}>
                    <button onClick={() => setPage('auth')} className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-teal-600 hover:bg-teal-700 animate-pulse">
                        Get Started <ArrowRightIcon />
                    </button>
                </div>
            </div>
            <div className="max-w-4xl mx-auto grid gap-8 md:grid-cols-2 lg:grid-cols-2 p-8 z-10">
                <FeatureCard icon={<BrainIcon />} title="Expand Your Knowledge" delay={400}>
                    Dive into quizzes across various topics and challenge yourself to learn something new every day.
                </FeatureCard>
                <FeatureCard icon={<AwardIcon />} title="Track Your Progress" delay={500}>
                    Monitor your performance, review your answers, and watch your scores improve over time.
                </FeatureCard>
            </div>
        </div>
    );
};

const AuthPage = ({ setPage }) => {
    const { login, register } = useAuth();
    const [isLoginView, setIsLoginView] = useState(true);
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        let result;
        if (isLoginView) {
            result = await login({ email, password });
        } else {
            result = await register({ name, email, password });
        }
        setLoading(false);

        if (result.success) {
            setPage('dashboard');
        } else {
            setError(result.message);
        }
    };

    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white p-8 rounded-xl shadow-lg">
                <h2 className="text-3xl font-bold text-center text-gray-800 mb-2">{isLoginView ? 'Welcome Back' : 'Create Your Account'}</h2>
                <p className="text-center text-gray-500 mb-6">{isLoginView ? 'Login to continue' : 'Get started with Testify'}</p>
                
                {error && <p className="bg-red-100 text-red-700 p-3 rounded-md mb-4 text-sm">{error}</p>}

                <form onSubmit={handleSubmit}>
                    {!isLoginView && (
                        <div className="mb-4">
                            <label className="block text-gray-700 mb-2" htmlFor="name">Full Name</label>
                            <input className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500" type="text" id="name" value={name} onChange={e => setName(e.target.value)} required disabled={loading} />
                        </div>
                    )}
                    <div className="mb-4">
                        <label className="block text-gray-700 mb-2" htmlFor="email">Email Address</label>
                        <input className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500" type="email" id="email" value={email} onChange={e => setEmail(e.target.value)} required disabled={loading} />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-700 mb-2" htmlFor="password">Password</label>
                        <input className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-teal-500" type="password" id="password" value={password} onChange={e => setPassword(e.target.value)} required disabled={loading} />
                    </div>
                    <button type="submit" className="w-full bg-teal-600 text-white py-2 rounded-lg hover:bg-teal-700 transition duration-300 font-semibold disabled:bg-teal-400" disabled={loading}>
                        {loading ? 'Processing...' : (isLoginView ? 'Login' : 'Sign Up')}
                    </button>
                </form>
                <p className="text-center text-gray-600 mt-4">
                    {isLoginView ? "Don't have an account?" : "Already have an account?"}
                    <button onClick={() => { setIsLoginView(!isLoginView); setError(''); }} className="text-teal-600 hover:underline ml-1 font-semibold">
                        {isLoginView ? 'Sign Up' : 'Login'}
                    </button>
                </p>
            </div>
        </div>
    );
};

const Dashboard = ({ setPage, setSelectedQuizId }) => {
    const { user, token } = useAuth();
    const [quizzes, setQuizzes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchQuizzes = async () => {
            try {
                const response = await fetch(`${API_URL}/quizzes`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (!response.ok) throw new Error('Could not fetch quizzes.');
                const data = await response.json();
                setQuizzes(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchQuizzes();
    }, [token]);

    if (loading) return <div className="text-center p-10">Loading quizzes...</div>;
    if (error) return <div className="text-center p-10 text-red-500">{error}</div>;

    return (
        <div className="flex-grow bg-gray-50 p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Hello, {user.name}!</h1>
                <p className="text-lg text-gray-600 mb-8">Ready to test your knowledge? Choose a quiz to begin.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {quizzes.map(quiz => (
                        <div key={quiz.id} className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300 group">
                            <div className="p-6">
                                <div className="flex items-center space-x-2 mb-2">
                                    <span className="px-2 py-1 text-xs font-semibold text-teal-800 bg-teal-100 rounded-full">{quiz.category}</span>
                                    <span className="px-2 py-1 text-xs font-semibold text-yellow-800 bg-yellow-100 rounded-full">{quiz.difficulty}</span>
                                </div>
                                <h3 className="text-xl font-bold text-gray-800 mb-2">{quiz.name}</h3>
                                <div className="flex justify-between text-sm text-gray-500 mb-4">
                                    <span>{quiz.questions} Questions</span>
                                    <span className="font-semibold">{quiz.submissions} Submissions</span>
                                </div>
                                <button onClick={() => { setSelectedQuizId(quiz.id); setPage('quiz'); }} className="w-full bg-teal-600 text-white py-2 rounded-lg hover:bg-teal-700 transition group-hover:scale-105 transform">
                                    Start Quiz
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

const QuizHistory = () => {
    const { token } = useAuth();
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const response = await fetch(`${API_URL}/history`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (!response.ok) throw new Error('Could not fetch history.');
                const data = await response.json();
                setHistory(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchHistory();
    }, [token]);

    if (loading) return <div className="text-center p-10">Loading history...</div>;
    if (error) return <div className="text-center p-10 text-red-500">{error}</div>;

    return (
        <div className="flex-grow bg-gray-50 p-4 sm:p-6 lg:p-8">
            <div className="max-w-7xl mx-auto">
                <h1 className="text-3xl font-bold text-gray-900 mb-8">Your Quiz History</h1>
                <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                    <table className="min-w-full">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Quiz Name</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date Taken</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Score</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                            {history.length > 0 ? (
                                history.map(item => (
                                    <tr key={item.res_id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.quizName}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">{new Date(item.date).toLocaleDateString()}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-teal-600">{item.score}%</td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan="3" className="text-center py-10 text-gray-500">You haven't completed any quizzes yet.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

const AdminPage = () => {
    const { token } = useAuth();
    const [activeTab, setActiveTab] = useState('manage');
    const [quizzes, setQuizzes] = useState([]);
    
    // State for Create Quiz form
    const [quizName, setQuizName] = useState('');
    const [quizCategory, setQuizCategory] = useState('General');
    const [quizDifficulty, setQuizDifficulty] = useState('Medium');
    const [createQuizMessage, setCreateQuizMessage] = useState({ type: '', text: '' });
    const [createQuizLoading, setCreateQuizLoading] = useState(false);

    // State for Add Question form
    const [selectedQuizId, setSelectedQuizId] = useState('');
    const [questionText, setQuestionText] = useState('');
    const [questionExplanation, setQuestionExplanation] = useState('');
    const [options, setOptions] = useState([
        { text: '', is_correct: true }, { text: '', is_correct: false },
        { text: '', is_correct: false }, { text: '', is_correct: false },
    ]);
    const [addQuestionMessage, setAddQuestionMessage] = useState({ type: '', text: '' });
    const [addQuestionLoading, setAddQuestionLoading] = useState(false);

    const fetchQuizzes = async () => {
        const response = await fetch(`${API_URL}/quizzes`, { headers: { 'Authorization': `Bearer ${token}` } });
        const data = await response.json();
        setQuizzes(data);
        if (data.length > 0 && !selectedQuizId) {
            setSelectedQuizId(data[0].id);
        }
    };

    useEffect(() => {
        fetchQuizzes();
    }, [token]);

    const handleCreateQuiz = async (e) => {
        e.preventDefault();
        setCreateQuizLoading(true);
        setCreateQuizMessage({ type: '', text: '' });
        try {
            const response = await fetch(`${API_URL}/admin/quizzes`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify({ name: quizName, category: quizCategory, difficulty: quizDifficulty }),
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || 'Failed to create quiz.');
            setCreateQuizMessage({ type: 'success', text: `Quiz "${quizName}" created!` });
            setQuizName('');
            fetchQuizzes(); // Refresh quiz list
        } catch (err) {
            setCreateQuizMessage({ type: 'error', text: err.message });
        } finally {
            setCreateQuizLoading(false);
        }
    };
    
    const handleAddQuestion = async (e) => {
        e.preventDefault();
        setAddQuestionLoading(true);
        setAddQuestionMessage({ type: '', text: '' });
        try {
            const response = await fetch(`${API_URL}/admin/questions`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
                body: JSON.stringify({ quizId: selectedQuizId, text: questionText, marks: 5, options, explanation: questionExplanation }),
            });
            const data = await response.json();
            if (!response.ok) throw new Error(data.message || 'Failed to add question.');
            setAddQuestionMessage({ type: 'success', text: `Question added successfully!`});
            setQuestionText('');
            setQuestionExplanation('');
            setOptions([
                { text: '', is_correct: true }, { text: '', is_correct: false },
                { text: '', is_correct: false }, { text: '', is_correct: false }
            ]);
            fetchQuizzes(); // Refresh quiz list to update question counts
        } catch (err) {
            setAddQuestionMessage({ type: 'error', text: err.message });
        } finally {
            setAddQuestionLoading(false);
        }
    };

    const handleDeleteQuiz = async (quizId) => {
        if (window.confirm('Are you sure you want to delete this quiz? This action cannot be undone.')) {
            try {
                const response = await fetch(`${API_URL}/admin/quizzes/${quizId}`, {
                    method: 'DELETE',
                    headers: { 'Authorization': `Bearer ${token}` },
                });
                if (!response.ok) throw new Error('Failed to delete quiz.');
                fetchQuizzes(); // Refresh the list
            } catch (err) {
                alert(err.message);
            }
        }
    };

    const handleOptionChange = (index, value) => {
        const newOptions = [...options];
        newOptions[index].text = value;
        setOptions(newOptions);
    };

    const handleCorrectOptionChange = (index) => {
        const newOptions = options.map((opt, i) => ({ ...opt, is_correct: i === index }));
        setOptions(newOptions);
    };

    const TabButton = ({ tabName, title }) => (
        <button onClick={() => setActiveTab(tabName)} className={`px-4 py-2 text-sm font-medium rounded-md ${activeTab === tabName ? 'bg-teal-600 text-white' : 'text-gray-600 hover:bg-gray-200'}`}>
            {title}
        </button>
    );

    const Message = ({ message }) => {
        if (!message.text) return null;
        const colors = message.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-700';
        return <p className={`${colors} p-3 rounded-md mb-4 text-sm`}>{message.text}</p>;
    };

    return (
        <div className="flex-grow bg-gray-50 p-4 sm:p-6 lg:p-8">
            <div className="max-w-4xl mx-auto space-y-8">
                <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
                <div className="bg-white p-4 rounded-xl shadow-lg">
                    <div className="flex space-x-2 border-b mb-4">
                        <TabButton tabName="manage" title="Manage Quizzes" />
                        <TabButton tabName="create" title="Create Quiz" />
                        <TabButton tabName="add" title="Add Question" />
                    </div>
                    <div className="p-4">
                        {activeTab === 'manage' && (
                            <div>
                                <h2 className="text-2xl font-semibold text-gray-800 mb-6">Manage Quizzes</h2>
                                <div className="space-y-4">
                                    {quizzes.map(quiz => (
                                        <div key={quiz.id} className="flex justify-between items-center bg-gray-50 p-4 rounded-lg">
                                            <div>
                                                <p className="font-bold text-gray-800">{quiz.name}</p>
                                                <p className="text-sm text-gray-500">ID: {quiz.id} | Questions: {quiz.questions} | Submissions: {quiz.submissions}</p>
                                            </div>
                                            <button onClick={() => handleDeleteQuiz(quiz.id)} className="bg-red-500 text-white p-2 rounded-full hover:bg-red-600">
                                                <TrashIcon />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                        {activeTab === 'create' && (
                            <div>
                                <h2 className="text-2xl font-semibold text-gray-800 mb-6">Create New Quiz</h2>
                                <Message message={createQuizMessage} />
                                <form onSubmit={handleCreateQuiz}>
                                    <div className="mb-4">
                                        <label className="block text-gray-700 mb-2" htmlFor="quizName">Quiz Name</label>
                                        <input className="w-full px-4 py-2 border rounded-lg" type="text" id="quizName" value={quizName} onChange={e => setQuizName(e.target.value)} required />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4 mb-6">
                                        <div>
                                            <label className="block text-gray-700 mb-2" htmlFor="quizCategory">Category</label>
                                            <select id="quizCategory" value={quizCategory} onChange={e => setQuizCategory(e.target.value)} className="w-full px-4 py-2 border rounded-lg">
                                                <option>General</option>
                                                <option>Programming</option>
                                                <option>Science</option>
                                                <option>History</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="block text-gray-700 mb-2" htmlFor="quizDifficulty">Difficulty</label>
                                            <select id="quizDifficulty" value={quizDifficulty} onChange={e => setQuizDifficulty(e.target.value)} className="w-full px-4 py-2 border rounded-lg">
                                                <option>Easy</option>
                                                <option>Medium</option>
                                                <option>Hard</option>
                                            </select>
                                        </div>
                                    </div>
                                    <button type="submit" className="w-full bg-teal-600 text-white py-2 rounded-lg" disabled={createQuizLoading}>
                                        {createQuizLoading ? 'Creating...' : 'Create Quiz'}
                                    </button>
                                </form>
                            </div>
                        )}
                        {activeTab === 'add' && (
                            <div>
                                <h2 className="text-2xl font-semibold text-gray-800 mb-6">Add Question to Quiz</h2>
                                <Message message={addQuestionMessage} />
                                <form onSubmit={handleAddQuestion}>
                                    <div className="mb-4">
                                        <label className="block text-gray-700 mb-2" htmlFor="quizSelect">Select Quiz</label>
                                        <select id="quizSelect" value={selectedQuizId} onChange={e => setSelectedQuizId(e.target.value)} className="w-full px-4 py-2 border rounded-lg">
                                            {quizzes.map(q => <option key={q.id} value={q.id}>{q.name}</option>)}
                                        </select>
                                    </div>
                                    <div className="mb-4">
                                        <label className="block text-gray-700 mb-2" htmlFor="questionText">Question Text</label>
                                        <textarea id="questionText" value={questionText} onChange={e => setQuestionText(e.target.value)} className="w-full px-4 py-2 border rounded-lg" required />
                                    </div>
                                     <div className="mb-4">
                                        <label className="block text-gray-700 mb-2" htmlFor="questionExplanation">Explanation</label>
                                        <textarea id="questionExplanation" value={questionExplanation} onChange={e => setQuestionExplanation(e.target.value)} className="w-full px-4 py-2 border rounded-lg" />
                                    </div>
                                    <div className="mb-6 space-y-4">
                                        <label className="block text-gray-700">Options (select the correct one)</label>
                                        {options.map((opt, index) => (
                                            <div key={index} className="flex items-center space-x-2">
                                                <input type="radio" name="correct_option" checked={opt.is_correct} onChange={() => handleCorrectOptionChange(index)} className="form-radio h-5 w-5 text-teal-600" />
                                                <input type="text" placeholder={`Option ${index + 1}`} value={opt.text} onChange={e => handleOptionChange(index, e.target.value)} className="w-full px-4 py-2 border rounded-lg" required />
                                            </div>
                                        ))}
                                    </div>
                                    <button type="submit" className="w-full bg-teal-600 text-white py-2 rounded-lg" disabled={addQuestionLoading}>
                                        {addQuestionLoading ? 'Adding...' : 'Add Question'}
                                    </button>
                                </form>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

const QuizScreen = ({ quizId, setPage, setFinalResult }) => {
    const { token } = useAuth();
    const [questions, setQuestions] = useState([]);
    const [currentQIndex, setCurrentQIndex] = useState(0);
    const [userAnswers, setUserAnswers] = useState({});
    const [timeLeft, setTimeLeft] = useState(10);
    const [selectedOption, setSelectedOption] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [startTime] = useState(Date.now());

    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                const response = await fetch(`${API_URL}/quizzes/${quizId}/questions`, {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
                if (!response.ok) throw new Error('Could not load questions.');
                const data = await response.json();
                setQuestions(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        fetchQuestions();
    }, [quizId, token]);

    useEffect(() => {
        if (timeLeft === 0) {
            handleNextQuestion();
        }
        const timer = setInterval(() => {
            setTimeLeft(t => t > 0 ? t - 1 : 0);
        }, 1000);
        return () => clearInterval(timer);
    }, [timeLeft, currentQIndex]);

    const handleNextQuestion = () => {
        const isLastQuestion = currentQIndex === questions.length - 1;
        const newAnswers = { ...userAnswers, [questions[currentQIndex].ques_id]: selectedOption };
        setUserAnswers(newAnswers);

        if (isLastQuestion) {
            const time_taken = Math.round((Date.now() - startTime) / 1000);
            setFinalResult({ answers: newAnswers, quizId, time_taken });
            setPage('results');
        } else {
            setCurrentQIndex(currentQIndex + 1);
            setSelectedOption(null);
            setTimeLeft(10);
        }
    };

    if (loading) return <div className="text-center p-10">Loading questions...</div>;
    if (error) return <div className="text-center p-10 text-red-500">{error}</div>;
    if (questions.length === 0) return <div className="text-center p-10">No questions found for this quiz.</div>;
    
    const currentQuestion = questions[currentQIndex];

    return (
        <div className="flex-grow bg-gray-100 flex items-center justify-center p-4">
            <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-2xl">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-2xl font-bold text-gray-800">Question {currentQIndex + 1}/{questions.length}</h2>
                    <div className="text-xl font-semibold bg-teal-100 text-teal-800 px-4 py-2 rounded-full">
                        00:{timeLeft.toString().padStart(2, '0')}
                    </div>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2.5 mb-6">
                    <div className="bg-teal-600 h-2.5 rounded-full" style={{ width: `${((currentQIndex + 1) / questions.length) * 100}%` }}></div>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-6">{currentQuestion.text}</h3>
                <div className="space-y-3">
                    {currentQuestion.options.map(option => (
                        <div key={option.o_id} 
                             onClick={() => setSelectedOption(option.o_id)}
                             className={`p-4 border rounded-lg cursor-pointer transition ${selectedOption === option.o_id ? 'bg-teal-500 text-white ring-2 ring-teal-500' : 'bg-gray-100 hover:bg-gray-200'}`}>
                            {option.text}
                        </div>
                    ))}
                </div>
                <div className="mt-8 flex justify-end">
                    <button onClick={handleNextQuestion} className="bg-teal-600 text-white px-8 py-2 rounded-lg hover:bg-teal-700">
                        {currentQIndex === questions.length - 1 ? 'Finish' : 'Next'}
                    </button>
                </div>
            </div>
        </div>
    );
};

const ResultsPage = ({ result, setPage }) => {
    const { token } = useAuth();
    const [analysis, setAnalysis] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!result) return;
        
        const submitResults = async () => {
            try {
                const response = await fetch(`${API_URL}/results`, {
                    method: 'POST',
                    headers: { 
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${token}` 
                    },
                    body: JSON.stringify(result),
                });
                if (!response.ok) throw new Error('Failed to submit results.');
                const data = await response.json();
                setAnalysis(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };
        submitResults();
    }, [result, token]);

    if (loading) return <div className="text-center p-10">Calculating your score...</div>;
    if (error) return <div className="text-center p-10 text-red-500">{error}</div>;
    if (!analysis) return null;

    const { score, review } = analysis;
    const correctAnswers = review.filter(q => q.userAnswerId === q.correctAnswerId).length;

    return (
        <div className="flex-grow bg-gray-50 p-4 sm:p-6 lg:p-8">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white p-8 rounded-xl shadow-lg text-center mb-8">
                    <h2 className="text-4xl font-bold text-gray-800 mb-2">Quiz Complete!</h2>
                    <p className="text-xl text-gray-600 mb-6">You scored</p>
                    <div className="bg-teal-50 p-6 rounded-lg mb-6 inline-block">
                        <p className="text-6xl font-bold text-teal-600">{score}%</p>
                        <p className="text-gray-600">{correctAnswers} out of {review.length} correct</p>
                    </div>
                </div>
                
                <h3 className="text-2xl font-bold text-gray-800 mb-6">Your Answers</h3>
                <div className="space-y-4">
                    {review.map((q, index) => {
                        const userAnswer = q.options.find(o => o.o_id === q.userAnswerId)?.text || "Not Answered";
                        const isCorrect = q.userAnswerId === q.correctAnswerId;
                        return (
                            <div key={q.ques_id} className="bg-white p-4 rounded-lg shadow">
                                <p className="font-semibold text-gray-800 mb-2">Q{index + 1}: {q.text}</p>
                                <p className={`flex items-center space-x-2 text-sm p-2 rounded ${isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                    {isCorrect ? <CheckCircleIcon /> : <XCircleIcon />}
                                    <span>Your answer: {userAnswer}</span>
                                </p>
                                {!isCorrect && (
                                    <p className="flex items-center space-x-2 text-sm p-2 mt-2 rounded bg-gray-100 text-gray-700">
                                        <span>Correct answer: {q.options.find(o => o.o_id === q.correctAnswerId).text}</span>
                                    </p>
                                )}
                                {q.explanation && (
                                    <p className="mt-2 text-sm text-gray-600 p-2 bg-blue-50 rounded">
                                        <strong>Explanation:</strong> {q.explanation}
                                    </p>
                                )}
                            </div>
                        );
                    })}
                </div>

                <div className="text-center mt-8">
                    <button onClick={() => setPage('dashboard')} className="bg-teal-600 text-white py-3 px-8 rounded-lg hover:bg-teal-700 transition mr-4">
                        Back to Dashboard
                    </button>
                     <button onClick={() => setPage('history')} className="bg-gray-200 text-gray-800 py-3 px-8 rounded-lg hover:bg-gray-300 transition">
                        View History
                    </button>
                </div>
            </div>
        </div>
    );
};

const ProfilePage = () => {
    const { user, token } = useAuth();
    const [history, setHistory] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchHistory = async () => {
            const response = await fetch(`${API_URL}/history`, { headers: { 'Authorization': `Bearer ${token}` } });
            const data = await response.json();
            setHistory(data);
            setLoading(false);
        };
        fetchHistory();
    }, [token]);

    const averageScore = history.length > 0 ? Math.round(history.reduce((acc, item) => acc + item.score, 0) / history.length) : 0;

    return (
        <div className="flex-grow bg-gray-50 p-4 sm:p-6 lg:p-8">
            <div className="max-w-4xl mx-auto">
                <div className="bg-white p-8 rounded-xl shadow-lg flex items-center space-x-6">
                    <div className="flex-shrink-0 w-24 h-24 bg-teal-100 rounded-full flex items-center justify-center">
                        <UserIcon className="w-12 h-12 text-teal-600" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900">{user.name}</h1>
                        <p className="text-lg text-gray-600">{user.email}</p>
                    </div>
                </div>
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                        <h2 className="text-xl font-semibold text-gray-700">Quizzes Taken</h2>
                        <p className="text-5xl font-bold text-teal-600 mt-2">{loading ? '...' : history.length}</p>
                    </div>
                    <div className="bg-white p-6 rounded-xl shadow-lg text-center">
                        <h2 className="text-xl font-semibold text-gray-700">Average Score</h2>
                        <p className="text-5xl font-bold text-teal-600 mt-2">{loading ? '...' : `${averageScore}%`}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- MAIN APP COMPONENT & ROUTER ---
const AppContent = () => {
    const { isAuthenticated } = useAuth();
    const [page, setPage] = useState('home');
    const [selectedQuizId, setSelectedQuizId] = useState(null);
    const [finalResult, setFinalResult] = useState(null);

    useEffect(() => {
        setPage(isAuthenticated ? 'dashboard' : 'home');
    }, [isAuthenticated]);

    const renderPage = () => {
        switch (page) {
            case 'auth': return <AuthPage setPage={setPage} />;
            case 'dashboard': return <Dashboard setPage={setPage} setSelectedQuizId={setSelectedQuizId} />;
            case 'history': return <QuizHistory />;
            case 'admin': return <AdminPage />;
            case 'quiz': return <QuizScreen quizId={selectedQuizId} setPage={setPage} setFinalResult={setFinalResult} />;
            case 'results': return <ResultsPage result={finalResult} setPage={setPage} />;
            case 'profile': return <ProfilePage />;
            case 'home':
            default: return <AnimatedHomePage setPage={setPage} />;
        }
    };

    return (
        <div className="min-h-screen flex flex-col font-sans">
            <Navbar setPage={setPage} />
            <main className="flex-grow">
                {renderPage()}
            </main>
            <Footer />
        </div>
    );
};

export default function App() {
    return (
        <AuthProvider>
            <AppContent />
        </AuthProvider>
    );
}

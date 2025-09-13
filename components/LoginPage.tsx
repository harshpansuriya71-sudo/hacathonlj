import React, { useState, useEffect } from 'react';
import { LogoIcon, QuoteIcon, CloseIcon, ShieldCheckIcon, TargetIcon, LayersIcon } from './icons';

interface LoginPageProps {
  onLogin: () => void;
}

const AnimatedShape: React.FC<{ className?: string, duration?: string, delay?: string }> = ({ className, duration, delay }) => (
  <div
    className={`absolute rounded-full filter blur-xl opacity-20 ${className}`}
    style={{ animation: `float ${duration || '20s'} infinite ease-in-out ${delay || '0s'}` }}
  />
);

const PillarCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="text-center">
      <div className="flex justify-center items-center mb-4">
        <div className="bg-gray-800/60 p-3 rounded-full border border-gray-700/50">
          {icon}
        </div>
      </div>
      <h3 className="text-lg font-bold mb-2">{title}</h3>
      <p className="text-gray-400 text-sm">{children}</p>
    </div>
  );

const ReviewCard: React.FC<{ quote: string; name: string; title: string }> = ({ quote, name, title }) => (
  <div className="bg-gray-800/50 p-6 rounded-xl border border-gray-700/50 relative">
    <QuoteIcon className="absolute top-4 left-4 h-8 w-8 text-gray-700" />
    <p className="text-gray-300 italic relative z-10">{quote}</p>
    <div className="mt-4 text-right">
      <p className="font-bold text-white">{name}</p>
      <p className="text-sm text-gray-400">{title}</p>
    </div>
  </div>
);

const LoginModal: React.FC<{ isOpen: boolean; onClose: () => void; onLogin: () => void; onSwitchToRegister: () => void; }> = ({ isOpen, onClose, onLogin, onSwitchToRegister }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
          if (event.key === 'Escape') {
            onClose();
          }
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (email && password) {
          onLogin();
        }
    };

    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 animate-fade-in"
            onClick={onClose}
        >
            <div 
                className="w-full max-w-sm bg-gray-800 border border-gray-700 rounded-2xl shadow-2xl p-8 transform animate-scale-in relative"
                onClick={(e) => e.stopPropagation()}
            >
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white">
                    <CloseIcon className="h-6 w-6" />
                </button>
                <h2 className="text-2xl font-bold text-white mb-1">Log In</h2>
                <p className="text-gray-400 mb-6 text-sm">Welcome back.</p>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-400 text-sm font-medium mb-2" htmlFor="login-email">
                            Email
                        </label>
                        <input
                            className="w-full px-4 py-2 bg-gray-700/80 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            id="login-email"
                            type="email"
                            placeholder="you@example.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            aria-label="Email"
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-400 text-sm font-medium mb-2" htmlFor="login-password">
                            Password
                        </label>
                        <input
                            className="w-full px-4 py-2 bg-gray-700/80 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            id="login-password"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            aria-label="Password"
                        />
                    </div>
                    <button
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg focus:outline-none focus:shadow-outline transition duration-300 disabled:opacity-50"
                        type="submit"
                        disabled={!email || !password}
                    >
                        Log In
                    </button>
                </form>
                 <p className="text-center text-sm text-gray-400 mt-6">
                    Don't have an account?{' '}
                    <button onClick={onSwitchToRegister} className="font-medium text-blue-400 hover:text-blue-300">
                        Sign Up
                    </button>
                </p>
            </div>
        </div>
    );
};

const RegisterModal: React.FC<{ isOpen: boolean; onClose: () => void; onRegister: () => void; onSwitchToLogin: () => void; }> = ({ isOpen, onClose, onRegister, onSwitchToLogin }) => {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    useEffect(() => {
        const handleEsc = (event: KeyboardEvent) => {
          if (event.key === 'Escape') onClose();
        };
        window.addEventListener('keydown', handleEsc);
        return () => window.removeEventListener('keydown', handleEsc);
    }, [onClose]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (password !== confirmPassword) {
            alert("Passwords do not match.");
            return;
        }
        if (fullName && email && password) {
          onRegister();
        }
    };

    if (!isOpen) return null;

    return (
        <div 
            className="fixed inset-0 bg-black/60 backdrop-blur-sm flex justify-center items-center z-50 animate-fade-in"
            onClick={onClose}
        >
            <div 
                className="w-full max-w-sm bg-gray-800 border border-gray-700 rounded-2xl shadow-2xl p-8 transform animate-scale-in relative"
                onClick={(e) => e.stopPropagation()}
            >
                <button onClick={onClose} className="absolute top-4 right-4 text-gray-500 hover:text-white">
                    <CloseIcon className="h-6 w-6" />
                </button>
                <h2 className="text-2xl font-bold text-white mb-1">Create Account</h2>
                <p className="text-gray-400 mb-6 text-sm">Get started with DocuMind AI.</p>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-400 text-sm font-medium mb-2" htmlFor="fullName">
                            Full Name
                        </label>
                        <input
                            className="w-full px-4 py-2 bg-gray-700/80 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            id="fullName" type="text" placeholder="John Doe" value={fullName} onChange={(e) => setFullName(e.target.value)} required aria-label="Full Name"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-400 text-sm font-medium mb-2" htmlFor="register-email">
                            Email
                        </label>
                        <input
                            className="w-full px-4 py-2 bg-gray-700/80 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            id="register-email" type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required aria-label="Email"
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-400 text-sm font-medium mb-2" htmlFor="register-password">
                            Password
                        </label>
                        <input
                            className="w-full px-4 py-2 bg-gray-700/80 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            id="register-password" type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required aria-label="Password"
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block text-gray-400 text-sm font-medium mb-2" htmlFor="confirm-password">
                            Confirm Password
                        </label>
                        <input
                            className="w-full px-4 py-2 bg-gray-700/80 border border-gray-600 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            id="confirm-password" type="password" placeholder="••••••••" value={confirmPassword} onChange={(e) => setConfirmPassword(e.target.value)} required aria-label="Confirm Password"
                        />
                    </div>
                    <button
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg focus:outline-none focus:shadow-outline transition duration-300 disabled:opacity-50"
                        type="submit"
                        disabled={!fullName || !email || !password || password !== confirmPassword}
                    >
                        Create Account
                    </button>
                </form>
                <p className="text-center text-sm text-gray-400 mt-6">
                    Already have an account?{' '}
                    <button onClick={onSwitchToLogin} className="font-medium text-blue-400 hover:text-blue-300">
                        Log In
                    </button>
                </p>
            </div>
        </div>
    );
};


const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
    const [isLoginOpen, setIsLoginOpen] = useState(false);
    const [isRegisterOpen, setIsRegisterOpen] = useState(false);

    const handleSwitchToRegister = () => {
        setIsLoginOpen(false);
        setIsRegisterOpen(true);
    };

    const handleSwitchToLogin = () => {
        setIsRegisterOpen(false);
        setIsLoginOpen(true);
    };

    const handleRegister = () => {
        // In a real app, you would register the user, then log them in.
        // For this simulation, we'll just log them in immediately.
        onLogin();
    };


  return (
    <div className="bg-gray-900 text-white">
      {/* Shared Styles & Animations */}
      <style>
          {`
            @keyframes float {
              0% { transform: translateY(0px) rotate(0deg); }
              50% { transform: translateY(-20px) rotate(180deg); }
              100% { transform: translateY(0px) rotate(360deg); }
            }
            @keyframes zoomIn {
              from { opacity: 0; transform: translateY(30px) scale(0.98); }
              to { opacity: 1; transform: translateY(0) scale(1); }
            }
            @keyframes fade-in {
              from { opacity: 0; }
              to { opacity: 1; }
            }
            @keyframes scale-in {
              from { opacity: 0; transform: scale(0.95); }
              to { opacity: 1; transform: scale(1); }
            }
            .animate-zoom-in {
              opacity: 0; /* Start hidden */
              animation: zoomIn 0.8s ease-out forwards;
            }
            .animate-fade-in { animation: fade-in 0.3s ease-out forwards; }
            .animate-scale-in { animation: scale-in 0.3s ease-out forwards; }
          `}
      </style>

      {/* Fixed Background Elements */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        <AnimatedShape className="bg-blue-500 w-72 h-72 top-1/4 left-1/4" duration="25s" />
        <AnimatedShape className="bg-purple-500 w-96 h-96 top-1/2 right-1/4" duration="30s" delay="-5s" />
        <AnimatedShape className="bg-green-500 w-60 h-60 bottom-1/4 left-1/3" duration="20s" delay="-10s" />
        <div className="absolute inset-0 bg-black/20 backdrop-blur-2xl"></div>
      </div>
      
      {/* Top Navigation */}
      <header className="fixed top-0 left-0 right-0 z-30 p-4 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex justify-between items-center p-2 bg-gray-900/20 backdrop-blur-lg rounded-xl border border-gray-700/50">
          <div className="flex items-center">
            <LogoIcon className="h-8 w-8 mr-3 text-blue-400" />
            <span className="text-xl font-bold">DocuMind AI</span>
          </div>
          <div className="flex items-center space-x-2">
            <button 
              onClick={() => setIsLoginOpen(true)}
              className="bg-gray-700/50 hover:bg-gray-600/50 border border-gray-600 text-white font-bold py-2 px-4 rounded-lg text-sm transition duration-300"
            >
              Login
            </button>
             <button 
              onClick={() => setIsRegisterOpen(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg text-sm transition duration-300"
            >
              Register
            </button>
          </div>
        </div>
      </header>
      
      {/* Modals */}
      <LoginModal isOpen={isLoginOpen} onClose={() => setIsLoginOpen(false)} onLogin={onLogin} onSwitchToRegister={handleSwitchToRegister} />
      <RegisterModal isOpen={isRegisterOpen} onClose={() => setIsRegisterOpen(false)} onRegister={handleRegister} onSwitchToLogin={handleSwitchToLogin} />

      {/* Scrollable Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex flex-col justify-center p-8 sm:p-12 lg:p-24">
          <div className="flex items-center mb-4 mt-20"> {/* Added margin-top to clear fixed header */}
            <LogoIcon className="h-12 w-12 mr-4 text-blue-400" />
            <h1 className="text-5xl font-bold">DocuMind AI</h1>
          </div>
          <p className="text-2xl text-gray-300 max-w-2xl">
            Unlock Your Document Intelligence.
          </p>
          <p className="mt-4 text-lg text-gray-400 max-w-3xl">
            DocuMind AI is an enterprise-grade platform that leverages cutting-edge generative AI to transform your unstructured documents into structured, searchable, and actionable knowledge. Go from data chaos to intelligent clarity.
          </p>
        </section>

        {/* Info about AI Section */}
        <section className="py-24 px-8">
            <div className="max-w-7xl mx-auto text-center animate-zoom-in">
                <h2 className="text-4xl font-bold mb-4">How Our AI Transforms Your Workflow</h2>
                <p className="text-gray-400 text-lg mb-20 max-w-3xl mx-auto">Go beyond simple keyword matching. Our platform understands context, concepts, and relationships within your documents to deliver unparalleled insights.</p>
                
                <div className="space-y-24 text-left">
                    {/* Feature 1 */}
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                            <h3 className="text-3xl font-bold mb-4 text-blue-400">Semantic Search</h3>
                            <p className="text-gray-300 text-lg">
                                Find documents based on meaning and context, not just keywords. Ask questions in natural language and get the most relevant results instantly, uncovering insights you never could with traditional search.
                            </p>
                        </div>
                        <img src="https://images.unsplash.com/photo-1531297484001-80022131f5a1?q=80&w=2020&auto=format&fit=crop" alt="Abstract data network" className="rounded-2xl shadow-2xl object-cover w-full h-full aspect-video" />
                    </div>

                    {/* Feature 2 */}
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div className="md:order-2">
                             <h3 className="text-3xl font-bold mb-4 text-blue-400">Intelligent Summarization</h3>
                            <p className="text-gray-300 text-lg">
                                Instantly get concise, accurate summaries of lengthy documents. Our AI extracts key points, action items, and conclusions, saving you hours of reading time and accelerating decision-making.
                            </p>
                        </div>
                        <img src="https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?q=80&w=2070&auto=format&fit=crop" alt="Data analysis on a screen" className="rounded-2xl shadow-2xl md:order-1 object-cover w-full h-full aspect-video" />
                    </div>

                    {/* Feature 3 */}
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <div>
                           <h3 className="text-3xl font-bold mb-4 text-blue-400">Data Extraction & Insights</h3>
                            <p className="text-gray-300 text-lg">
                                Automatically identify and extract key information like names, dates, contract values, and custom entities. Turn your unstructured documents into structured, queryable data for deeper analysis.
                            </p>
                        </div>
                        <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop" alt="Data charts and graphs" className="rounded-2xl shadow-2xl object-cover w-full h-full aspect-video" />
                    </div>
                </div>
            </div>
        </section>

        {/* Core Pillars Section */}
        <section className="py-24 px-8 bg-gray-900/50">
            <div className="max-w-5xl mx-auto text-center animate-zoom-in" style={{ animationDelay: '100ms' }}>
                <h2 className="text-4xl font-bold mb-4">Built for the Modern Enterprise</h2>
                <p className="text-gray-400 text-lg mb-16 max-w-3xl mx-auto">
                    We provide the reliability, security, and scalability your business demands, powered by state-of-the-art AI.
                </p>
                <div className="grid md:grid-cols-3 gap-12">
                    <PillarCard icon={<TargetIcon className="h-8 w-8 text-blue-400" />} title="Unmatched Accuracy">
                        Leveraging Google's Gemini models to provide industry-leading precision in summarization, search, and data analysis.
                    </PillarCard>
                    <PillarCard icon={<ShieldCheckIcon className="h-8 w-8 text-blue-400" />} title="Enterprise-Grade Security">
                        Your data is protected with end-to-end encryption and robust access controls, ensuring compliance and peace of mind.
                    {/* FIX: Corrected typo from PeillarCard to PillarCard */}
                    </PillarCard>
                    <PillarCard icon={<LayersIcon className="h-8 w-8 text-blue-400" />} title="Seamless Integration">
                        Easily connect to your existing workflows with our powerful API and pre-built connectors.
                    </PillarCard>
                </div>
            </div>
        </section>

        {/* Reviews Section */}
        <section className="py-24 px-8">
            <div className="max-w-5xl mx-auto text-center animate-zoom-in" style={{ animationDelay: '300ms' }}>
                <h2 className="text-4xl font-bold mb-12">Trusted by Professionals</h2>
                <div className="grid md:grid-cols-2 gap-8">
                    <ReviewCard name="Sarah L." title="Legal Analyst, LexCorp" quote="DocuMind AI has revolutionized how we handle case files. The semantic search is incredibly powerful for finding precedents that keyword searches would miss." />
                    <ReviewCard name="Mark C." title="Project Manager, Innovate Inc." quote="The AI summaries are a lifesaver. I can get the gist of a 50-page technical spec in under a minute. It's an essential tool for my team." />
                </div>
            </div>
        </section>

        {/* Contact Us Section */}
        <footer className="py-24 px-8 text-center animate-zoom-in bg-gray-900/50" style={{ animationDelay: '500ms' }}>
            <div className="max-w-2xl mx-auto">
                <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
                <p className="text-gray-400 text-lg mb-8">
                    Contact us for a demo or to learn more about how DocuMind AI can integrate with your enterprise workflow.
                </p>
                <div className="flex justify-center items-center gap-8 text-gray-300">
                    <span>info@documind.ai</span>
                    <span>(555) 123-4567</span>
                </div>
            </div>
        </footer>
      </div>
    </div>
  );
};

export default LoginPage;
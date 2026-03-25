import React, { useState, useEffect } from 'react';

// Shared Components
const Navbar = ({ onViewChange, currentView, onShowHistory }) => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navClass = isScrolled || currentView !== 'landing' ? 'glass-dark scrolled shadow-lg' : 'transparent';
    
    return (
        <nav className={navClass}>
            <div className="container nav-container">
                <div className="logo" onClick={() => onViewChange('landing')} style={{ cursor: 'pointer' }}>
                    <img src="../university_logo.png" alt="University of Sialkot Logo" style={{ height: '60px' }} />
                </div>
                <ul className="nav-links">
                    <li><a href="#home" onClick={() => onViewChange('landing')}>Home</a></li>
                    <li className="dropdown">
                        <a href="#about" onClick={() => onViewChange('landing')}>About <span className="arrow">▼</span></a>
                        <ul className="dropdown-menu">
                            <li><a href="#" onClick={(e) => { e.preventDefault(); onShowHistory(); }}>History</a></li>
                        </ul>
                    </li>
                    <li><a href="#academics" onClick={() => onViewChange('landing')}>Academics</a></li>
                    <li className="dropdown">
                        <a href="#admission" onClick={() => onViewChange('landing')}>Admission <span className="arrow">▼</span></a>
                        <ul className="dropdown-menu">
                            <li><a href="#" onClick={(e) => e.preventDefault()}>Undergraduate Programs</a></li>
                            <li><a href="#" onClick={(e) => e.preventDefault()}>Postgraduate Programs</a></li>
                        </ul>
                    </li>
                    <li><a href="#contact" onClick={() => onViewChange('landing')}>Contact</a></li>
                </ul>
                <div className="auth-buttons">
                    <button className="btn btn-outline" onClick={() => onViewChange('login')}>Login</button>
                    <button className="btn btn-secondary" onClick={() => onViewChange('signup')}>Apply For</button>
                </div>
            </div>
        </nav>
    );
};

const Hero = ({ onGetStarted }) => {
    return (
        <section id="home" className="hero section">
            <div className="container hero-content">
                <h1 className="fade-in" style={{ animationDelay: '0.2s' }}>Welcome to <span className="accent-text">Campus 360</span></h1>
                <p className="fade-in" style={{ animationDelay: '0.4s' }}>Start Your Career with Passion. Experience the Future of University Management at the University Of Sialkot.</p>
                <div className="fade-in" style={{ animationDelay: '0.6s', display: 'flex', gap: '15px', justifyContent: 'center' }}>
                    <button onClick={onGetStarted} className="btn btn-secondary">Explore Admissions</button>
                    <a href="#about" className="btn btn-outline">Learn More</a>
                </div>
            </div>
        </section>
    );
};

const Features = () => {
    const features = [
        { title: "Student Module", desc: "Digital ecosystem managing student activities, clubs, and societies.", icon: "🌟" },
        { title: "Teacher Module", desc: "Intelligent analytics for grades, performance, and academic growth.", icon: "👨‍🏫" },
        { title: "Exam Module", desc: "Automated examination scheduling, result generation, and transcripts.", icon: "✍️" },
        { title: "Finance Module", desc: "One-click fee payments, scholarship portals, and digital receipts.", icon: "💳" },
        { title: "Registration Module", desc: "Seamless course registration and student enrollment lifecycle.", icon: "📋" },
        { title: "Admission Module", desc: "Automated inquiry handling and simplified admission processes.", icon: "🎓" }
    ];

    return (
        <section id="features" className="section bg-white">
            <div className="container text-center">
                <h2 className="mb-5">Experience Our <span style={{ color: 'var(--primary-navy)' }}>Smart Modules</span></h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px', marginTop: '40px' }}>
                    {features.map((f, i) => (
                        <div key={i} className="card modern-card">
                            <div className="card-icon">{f.icon}</div>
                            <h3>{f.title}</h3>
                            <p style={{ color: 'var(--dark-gray)', marginTop: '10px' }}>{f.desc}</p>
                            <div className="card-overlay"></div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

const HistoryModal = ({ isOpen, onClose }) => {
    if (!isOpen) return null;
    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content fade-in" onClick={(e) => e.stopPropagation()}>
                <button className="close-btn" onClick={onClose}>&times;</button>
                <h2>University <span className="accent-text">History</span></h2>
                <div className="history-text">
                    <p><strong>The University of Sialkot Act (IX) 2018: A New Era of Independence</strong></p>
                    <p>
                        In 2018, a significant milestone was achieved when the sub-campus transitioned into a 
                        full-fledged private university under the University of Sialkot Act (IX) of 2018. 
                        This transition marked the emergence of USKT as a leading academic institution, 
                        offering diverse academic disciplines and advancing opportunities in higher education.
                    </p>
                    <p>
                        The university’s evolution is intricately tied to Sialkot’s cultural and industrial significance. 
                        Known for its innovation, creativity, and as the birthplace of the great poet-philosopher Muhammad Iqbal, 
                        Sialkot provided a fertile environment for USKT to flourish. The university’s development complements 
                        the city’s dynamic character, serving as an educational beacon for students and professionals 
                        from across the country and beyond.
                    </p>
                    <p><strong>A Remarkable Beginning: Establishment as a Sub-Campus</strong></p>
                    <p>
                        The University of Sialkot (USKT) traces its origins to 2013, when it was established as a 
                        sub-campus of the University of Gujrat under the Public-Private Partnership (PPP) model. 
                        This initiative laid the groundwork for creating a transformative academic institution 
                        committed to fostering intellectual and professional growth at a wider scale.
                    </p>
                </div>
            </div>
        </div>
    );
};

const ContactForm = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [status, setStatus] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!formData.name || !formData.email) {
            setStatus('Please fill in all required fields.');
            return;
        }
        setStatus('Thank you! Your inquiry has been sent.');
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <section id="contact" className="section" style={{ background: 'var(--light-gray)' }}>
            <div className="container">
                <div style={{ maxWidth: '600px', margin: '0 auto' }} className="card">
                    <h2 className="text-center mb-4">Contact USKT Support</h2>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Full Name</label>
                            <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                placeholder="Your Name"
                            />
                        </div>
                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                placeholder="email@example.com"
                            />
                        </div>
                        <div className="form-group">
                            <label>Message</label>
                            <textarea
                                rows="4"
                                value={formData.message}
                                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                placeholder="How can we help you?"
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary w-100" style={{ width: '100%' }}>Send Message</button>
                        {status && <p style={{ marginTop: '15px', textAlign: 'center', color: status.includes('Sent') ? 'green' : 'red' }}>{status}</p>}
                    </form>
                </div>
            </div>
        </section>
    );
};

const Footer = () => {
    return (
        <footer className="glass-dark section" style={{ padding: '40px 0', color: 'white' }}>
            <div className="container">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '30px' }}>
                    <div>
                        <h3>University of Sialkot</h3>
                        <p>Empowering the future of Pakistan with technology.</p>
                    </div>
                    <div style={{ display: 'flex', gap: '20px' }}>
                        <a href="#" style={{ color: 'white', textDecoration: 'none' }}>Facebook</a>
                        <a href="#" style={{ color: 'white', textDecoration: 'none' }}>Twitter</a>
                        <a href="#" style={{ color: 'white', textDecoration: 'none' }}>LinkedIn</a>
                        <a href="#" style={{ color: 'white', textDecoration: 'none' }}>Instagram</a>
                    </div>
                </div>
                <hr style={{ margin: '30px 0', opacity: '0.2' }} />
                <p className="text-center" style={{ fontSize: '0.9rem' }}>© 2024 University of Sialkot. USKT ERP Portal. All rights reserved.</p>
            </div>
        </footer>
    );
};

const LoginPage = ({ onViewChange }) => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState({});

    const validate = () => {
        const newErrors = {};
        if (!formData.email) newErrors.email = "Email/Username is required";
        else if (!/\S+@\S+\.\S+/.test(formData.email) && !formData.email.includes("admin")) {
            newErrors.email = "Please enter a valid email or username";
        }
        if (!formData.password) newErrors.password = "Password is required";
        return newErrors;
    };

    const handleLogin = (e) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        alert("Login successful! Redirecting...");
    };

    return (
        <div className="auth-page">
            <div className="card auth-card fade-in">
                <div className="auth-header">
                    <h2>Login</h2>
                    <p>Enter your credentials to access ERP</p>
                </div>
                <form onSubmit={handleLogin}>
                    <div className="form-group">
                        <label>Email or Username</label>
                        <input 
                            type="text" 
                            placeholder="username@uskt.edu.pk"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                        />
                        {errors.email && <span className="error-text">{errors.email}</span>}
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input 
                            type="password" 
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={(e) => setFormData({...formData, password: e.target.value})}
                        />
                        {errors.password && <span className="error-text">{errors.password}</span>}
                    </div>
                    <a href="#" className="forgot-password">Forgot Password?</a>
                    <button type="submit" className="btn btn-primary w-100" style={{ width: '100%' }}>Login</button>
                </form>
                <a href="#" className="auth-link" onClick={() => onViewChange('signup')}>Don't have an account? Sign Up</a>
            </div>
        </div>
    );
};

const SignupPage = ({ onViewChange }) => {
    const [formData, setFormData] = useState({ 
        role: 'student', 
        name: '', 
        email: '', 
        password: '', 
        confirmPassword: '' 
    });
    const [errors, setErrors] = useState({});

    const validate = () => {
        const newErrors = {};
        if (!formData.name) newErrors.name = "Full name is required";
        if (!formData.email) newErrors.email = "Email is required";
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Enter a valid email";
        if (!formData.password) newErrors.password = "Password is required";
        else if (formData.password.length < 6) newErrors.password = "Password must be at least 6 characters";
        if (formData.password !== formData.confirmPassword) newErrors.confirmPassword = "Passwords do not match";
        return newErrors;
    };

    const handleSignup = (e) => {
        e.preventDefault();
        const validationErrors = validate();
        if (Object.keys(validationErrors).length > 0) {
            setErrors(validationErrors);
            return;
        }
        alert("Account created successfully!");
        onViewChange('login');
    };

    return (
        <div className="auth-page">
            <div className="card auth-card fade-in">
                <div className="auth-header">
                    <h2>Sign Up</h2>
                    <p>Create your University ERP account</p>
                </div>
                <form onSubmit={handleSignup}>
                    <div className="form-group">
                        <label>Select Role</label>
                        <select 
                            value={formData.role}
                            onChange={(e) => setFormData({...formData, role: e.target.value})}
                        >
                            <option value="student">Student</option>
                            <option value="teacher">Teacher</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Full Name</label>
                        <input 
                            type="text" 
                            placeholder="John Doe"
                            value={formData.name}
                            onChange={(e) => setFormData({...formData, name: e.target.value})}
                        />
                        {errors.name && <span className="error-text">{errors.name}</span>}
                    </div>
                    <div className="form-group">
                        <label>Email Address</label>
                        <input 
                            type="email" 
                            placeholder="john@uskt.edu.pk"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                        />
                        {errors.email && <span className="error-text">{errors.email}</span>}
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input 
                            type="password" 
                            placeholder="••••••••"
                            value={formData.password}
                            onChange={(e) => setFormData({...formData, password: e.target.value})}
                        />
                        {errors.password && <span className="error-text">{errors.password}</span>}
                    </div>
                    <div className="form-group">
                        <label>Confirm Password</label>
                        <input 
                            type="password" 
                            placeholder="••••••••"
                            value={formData.confirmPassword}
                            onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
                        />
                        {errors.confirmPassword && <span className="error-text">{errors.confirmPassword}</span>}
                    </div>
                    <button type="submit" className="btn btn-primary w-100" style={{ width: '100%', marginTop: '10px' }}>Create Account</button>
                </form>
                <a href="#" className="auth-link" onClick={() => onViewChange('login')}>Already have an account? Login</a>
                <button className="btn btn-outline w-100" style={{ marginTop: '15px', width: '100%', borderColor: 'var(--medium-gray)', color: 'var(--dark-gray)' }} onClick={() => onViewChange('landing')}>Back to Home</button>
            </div>
        </div>
    );
};

const App = () => {
    const [view, setView] = useState('landing');
    const [isHistoryOpen, setIsHistoryOpen] = useState(false);

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [view]);

    const renderContent = () => {
        if (view === 'login') return <LoginPage onViewChange={setView} />;
        if (view === 'signup') return <SignupPage onViewChange={setView} />;
        
        return (
            <>
                <Hero onGetStarted={() => setView('login')} />
                <Features />
                <div id="about" className="section container text-center">
                    <h2 className="mb-4">About <span className="accent-text">USKT ERP</span></h2>
                    <p style={{ maxWidth: '800px', margin: '20px auto', fontSize: '1.2rem', color: 'var(--dark-gray)' }}>
                        The University of Sialkot (USKT) is committed to digital transformation. 
                        Our Enterprise Resource Planning (ERP) system is designed to streamline academic and 
                        administrative workflows, providing a seamless experience for students, faculty, and management.
                    </p>
                </div>
                <ContactForm />
            </>
        );
    };

    return (
        <div id="top">
            <Navbar 
                onViewChange={setView} 
                currentView={view} 
                onShowHistory={() => setIsHistoryOpen(true)} 
            />
            {renderContent()}
            <HistoryModal isOpen={isHistoryOpen} onClose={() => setIsHistoryOpen(false)} />
            <Footer />
        </div>
    );
};

export default App;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import FooterLinks from '../components/FooterLinks';

const candidatePortalBaseUrl = 'https://candidate.testacare-careers.co.uk';
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';

const backgroundStyle = {
  backgroundImage: "url('/assets/images/EE_Hero_Home.jpg')",
  backgroundSize: 'cover',
  backgroundPosition: 'center',
  minHeight: '100vh'
};

const Panel = ({ children }) => (
  <div className="bg-white shadow-lg border border-gray-200 rounded mb-6">{children}</div>
);

const CandidateCentre = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('login'); // 'login' or 'register'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [registerData, setRegisterData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccessMessage('');

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });

      const data = await response.json();

      if (response.ok) {
        // Store token and email
        localStorage.setItem('token', data.token);
        localStorage.setItem('email', data.data.email);

        // Redirect to candidate portal
        navigate('/candidate-portal');
      } else {
        setError(data.message || 'Login failed. Please check your credentials.');
      }
    } catch (err) {
      console.error('Login error:', err);
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccessMessage('');

    // Validate passwords match
    if (registerData.password !== registerData.confirmPassword) {
      setError('Passwords do not match');
      setLoading(false);
      return;
    }

    // Validate password strength
    if (registerData.password.length < 8) {
      setError('Password must be at least 8 characters long');
      setLoading(false);
      return;
    }

    try {
      const response = await fetch(`${API_BASE_URL}/api/auth/register-candidate`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          firstName: registerData.firstName,
          lastName: registerData.lastName,
          email: registerData.email,
          password: registerData.password
        })
      });

      const data = await response.json();

      if (response.ok) {
        setSuccessMessage('Registration successful! You can now sign in with your credentials.');
        // Reset form
        setRegisterData({
          firstName: '',
          lastName: '',
          email: '',
          password: '',
          confirmPassword: ''
        });
        // Switch to login tab after 2 seconds
        setTimeout(() => {
          setActiveTab('login');
          setEmail(registerData.email);
        }, 2000);
      } else {
        setError(data.message || 'Registration failed. Please try again.');
      }
    } catch (err) {
      console.error('Registration error:', err);
      setError('An error occurred. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleRegisterInputChange = (e) => {
    const { name, value } = e.target;
    setRegisterData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  return (
  <div className="CandidateCentre" style={backgroundStyle}>
    <Header />
    <div className="pt-24 lg:pt-32" />

    <div className="max-w-3xl mx-auto px-4 pb-16">
      <Panel>
        <div className="px-8 py-10 text-center">
          <img
            src="/assets/images/testa-care-logo.png"
            alt="Testa Care logo"
            className="mx-auto mb-6 w-56"
          />
          <h1 className="text-3xl font-light text-gray-700">Testa Care Candidate Centre</h1>
        </div>
      </Panel>

      <Panel>
        {/* Tab Navigation */}
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => {
              setActiveTab('login');
              setError('');
              setSuccessMessage('');
            }}
            className={`flex-1 px-8 py-4 text-lg font-medium transition ${
              activeTab === 'login'
                ? 'bg-white text-[#EA8B3C] border-b-2 border-[#EA8B3C]'
                : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => {
              setActiveTab('register');
              setError('');
              setSuccessMessage('');
            }}
            className={`flex-1 px-8 py-4 text-lg font-medium transition ${
              activeTab === 'register'
                ? 'bg-white text-[#EA8B3C] border-b-2 border-[#EA8B3C]'
                : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
            }`}
          >
            Register
          </button>
        </div>
        <div className="p-8 space-y-6">
          {error && (
            <div className="border border-red-300 bg-red-50 text-red-700 px-4 py-3 rounded">
              {error}
            </div>
          )}

          {successMessage && (
            <div className="border border-green-300 bg-green-50 text-green-700 px-4 py-3 rounded">
              {successMessage}
            </div>
          )}

          {/* Login Form */}
          {activeTab === 'login' && (
            <>
              <div className="border border-[#d1e7f5] bg-[#f2f9ff] text-[#2c5f7c] px-4 py-3 rounded">
                Sign in with your email address and password:
              </div>

              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="login_email">
                    Email Address
                  </label>
                  <input
                    id="login_email"
                    name="login_email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email address here"
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="login_password">
                    Password
                  </label>
                  <input
                    id="login_password"
                    name="login_password"
                    type="password"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your account password here"
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]"
                  />
                </div>
                <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                  <button
                    type="submit"
                    disabled={loading}
                    className="inline-flex items-center justify-center gap-2 bg-[#EA8B3C] text-white px-6 py-3 rounded font-semibold hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Signing In...' : 'Sign In'}
                  </button>
                  <a
                    href="#"
                    onClick={(e) => {
                      e.preventDefault();
                      alert('Password reset functionality coming soon!');
                    }}
                    className="text-sm text-[#EA8B3C] hover:underline"
                  >
                    Forgot password?
                  </a>
                </div>
              </form>
            </>
          )}

          {/* Registration Form */}
          {activeTab === 'register' && (
            <>
              <div className="border border-[#d1e7f5] bg-[#f2f9ff] text-[#2c5f7c] px-4 py-3 rounded">
                Create your account to apply for positions at Testa Care:
              </div>

              <form onSubmit={handleRegister} className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="firstName">
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="firstName"
                      name="firstName"
                      type="text"
                      required
                      value={registerData.firstName}
                      onChange={handleRegisterInputChange}
                      placeholder="Enter your first name"
                      className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="lastName">
                      Last Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="lastName"
                      name="lastName"
                      type="text"
                      required
                      value={registerData.lastName}
                      onChange={handleRegisterInputChange}
                      placeholder="Enter your last name"
                      className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="register_email">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="register_email"
                    name="email"
                    type="email"
                    required
                    value={registerData.email}
                    onChange={handleRegisterInputChange}
                    placeholder="Enter your email address"
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="register_password">
                    Password <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="register_password"
                    name="password"
                    type="password"
                    required
                    minLength={8}
                    value={registerData.password}
                    onChange={handleRegisterInputChange}
                    placeholder="Create a password (min. 8 characters)"
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]"
                  />
                  <p className="text-xs text-gray-500 mt-1">Password must be at least 8 characters long</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1" htmlFor="confirmPassword">
                    Confirm Password <span className="text-red-500">*</span>
                  </label>
                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    required
                    value={registerData.confirmPassword}
                    onChange={handleRegisterInputChange}
                    placeholder="Re-enter your password"
                    className="w-full border border-gray-300 rounded px-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#EA8B3C]"
                  />
                </div>
                <div>
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#EA8B3C] text-white px-6 py-3 rounded font-semibold hover:opacity-90 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {loading ? 'Creating Account...' : 'Create Account'}
                  </button>
                </div>
              </form>
            </>
          )}

          <p className="text-xs text-gray-500 text-center">
            Protected by reCAPTCHA and Google <strong>Privacy Policy</strong> & <strong>Terms of Service</strong>.
          </p>
        </div>
      </Panel>
    </div>

    <FooterLinks />
  </div>
  );
};

export default CandidateCentre;

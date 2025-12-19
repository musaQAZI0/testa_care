import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AuthCallback = () => {
  const navigate = useNavigate();
  const [status, setStatus] = useState('processing');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    const handleCallback = async () => {
      try {
        // Get URL parameters
        const urlParams = new URLSearchParams(window.location.search);
        const token = urlParams.get('token');
        const provider = urlParams.get('provider');
        const error = urlParams.get('error');

        // Handle errors
        if (error) {
          setStatus('error');
          switch (error) {
            case 'auth_failed':
              setErrorMessage('Authentication failed. Please try again.');
              break;
            case 'server_error':
              setErrorMessage('Server error occurred. Please try again later.');
              break;
            case 'oauth_failed':
              setErrorMessage('OAuth authentication failed. Please try again.');
              break;
            default:
              setErrorMessage('An unknown error occurred. Please try again.');
          }

          // Redirect to login page after 3 seconds
          setTimeout(() => {
            navigate('/candidate-centre');
          }, 3000);
          return;
        }

        // Handle successful authentication
        if (token) {
          // Store token and email in localStorage
          localStorage.setItem('token', token);

          // Fetch user details
          const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';
          const response = await fetch(`${API_BASE_URL}/api/auth/me`, {
            headers: {
              'Authorization': `Bearer ${token}`,
              'Content-Type': 'application/json'
            }
          });

          if (response.ok) {
            const data = await response.json();
            const user = data.data;

            // Store user email
            if (user.email) {
              localStorage.setItem('email', user.email);
            }

            setStatus('success');

            // Redirect to dashboard or home page after 2 seconds
            setTimeout(() => {
              // You can customize this redirect based on user role
              if (user.role === 'admin') {
                navigate('/admin/dashboard');
              } else {
                navigate('/');
              }
            }, 1500);
          } else {
            throw new Error('Failed to fetch user details');
          }
        } else {
          throw new Error('No token received');
        }
      } catch (error) {
        console.error('OAuth callback error:', error);
        setStatus('error');
        setErrorMessage('Failed to complete authentication. Please try again.');

        // Redirect to login page after 3 seconds
        setTimeout(() => {
          navigate('/candidate-centre');
        }, 3000);
      }
    };

    handleCallback();
  }, [navigate]);

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="max-w-md w-full bg-white shadow-lg rounded-lg p-8 text-center">
        {status === 'processing' && (
          <>
            <div className="mb-4">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-[#EA8B3C]"></div>
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Completing Sign In...</h2>
            <p className="text-gray-600">Please wait while we authenticate your account.</p>
          </>
        )}

        {status === 'success' && (
          <>
            <div className="mb-4">
              <svg
                className="mx-auto h-12 w-12 text-green-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Sign In Successful!</h2>
            <p className="text-gray-600">Redirecting you to your dashboard...</p>
          </>
        )}

        {status === 'error' && (
          <>
            <div className="mb-4">
              <svg
                className="mx-auto h-12 w-12 text-red-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-semibold text-gray-800 mb-2">Authentication Failed</h2>
            <p className="text-gray-600 mb-4">{errorMessage}</p>
            <p className="text-sm text-gray-500">Redirecting you back to the login page...</p>
          </>
        )}
      </div>
    </div>
  );
};

export default AuthCallback;

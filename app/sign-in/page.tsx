'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/firebase/auth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function SignIn() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [verificationId, setVerificationId] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [method, setMethod] = useState<'email' | 'phone' | 'passwordless'>('email');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const { user, signInWithGoogle, signInWithEmail, signInWithPhone, verifyPhoneCode, sendPasswordlessLink, checkProfileCompletion } = useAuth();
  const router = useRouter();

  useEffect(() => {
    const handleAuthChange = async () => {
      if (user) {
        const isProfileComplete = await checkProfileCompletion();
        const returnUrl = new URLSearchParams(window.location.search).get('returnUrl');
        
        if (!isProfileComplete) {
          router.push('/complete-profile');
        } else if (returnUrl) {
          router.push(returnUrl);
        } else {
          router.push('/');
        }
      }
    };

    handleAuthChange();
  }, [user, router, checkProfileCompletion]);

  const handleEmailSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      await signInWithEmail(email, password);
    } catch (error: any) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setLoading(true);
      await signInWithGoogle();
    } catch (error: any) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePhoneSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      // Normalize phone number: remove spaces/formatting and prefix +91 when no country code provided
      let normalized = phoneNumber.trim();
      // Remove common separators
      normalized = normalized.replace(/[^+\d]/g, '');

      if (!normalized.startsWith('+')) {
        // If number starts with 0 (e.g. 0712345678), strip leading zeros
        normalized = normalized.replace(/^0+/, '');
        // Prefix India country code
        normalized = `+91${normalized}`;
      }

      const confirmation = await signInWithPhone(normalized);
      setVerificationId(confirmation.verificationId);
    } catch (error: any) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyCode = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      await verifyPhoneCode(verificationId, verificationCode);
    } catch (error: any) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePasswordlessSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      await sendPasswordlessLink(email);
      alert('Check your email for the sign-in link!');
    } catch (error: any) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        <div>
          <h2 className="mt-6 text-center text-3xl font-extrabold text-gray-900">Sign in to your account</h2>
        </div>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative" role="alert">
            <span className="block sm:inline">{error}</span>
          </div>
        )}

        <div className="mt-8 space-y-6">
          <div className="flex justify-center space-x-4">
            <button
              type="button"
              className={`px-4 py-2 rounded-md ${method === 'email' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
              onClick={() => setMethod('email')}
            >
              Email
            </button>
            <button
              type="button"
              className={`px-4 py-2 rounded-md ${method === 'phone' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
              onClick={() => setMethod('phone')}
            >
              Phone
            </button>
            <button
              type="button"
              className={`px-4 py-2 rounded-md ${method === 'passwordless' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}
              onClick={() => setMethod('passwordless')}
            >
              Passwordless
            </button>
          </div>

          {method === 'email' && (
            <form className="mt-8 space-y-6" onSubmit={handleEmailSignIn}>
              <div className="rounded-md shadow-sm -space-y-px">
                <div>
                  <input
                    type="email"
                    required
                    className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-t-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                    placeholder="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div>
                  <input
                    type="password"
                    required
                    className="appearance-none rounded-none relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 rounded-b-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <button
                  type="submit"
                  disabled={loading}
                  className="group relative w-full flex justify-center py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                >
                  {loading ? 'Signing in...' : 'Sign in'}
                </button>
              </div>
            </form>
          )}

          {method === 'phone' && !verificationId && (
            <form className="mt-8 space-y-6" onSubmit={handlePhoneSignIn}>
              <div>
                <input
                  type="tel"
                  required
                  className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                  placeholder="Phone number (+1234567890)"
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value)}
                />
              </div>
              <div id="recaptcha-container"></div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                {loading ? 'Sending code...' : 'Send verification code'}
              </button>
            </form>
          )}

          {method === 'phone' && verificationId && (
            <form className="mt-8 space-y-6" onSubmit={handleVerifyCode}>
              <div>
                <input
                  type="text"
                  required
                  className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                  placeholder="Verification code"
                  value={verificationCode}
                  onChange={(e) => setVerificationCode(e.target.value)}
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                {loading ? 'Verifying...' : 'Verify code'}
              </button>
            </form>
          )}

          {method === 'passwordless' && (
            <form className="mt-8 space-y-6" onSubmit={handlePasswordlessSignIn}>
              <div>
                <input
                  type="email"
                  required
                  className="appearance-none rounded-md relative block w-full px-3 py-2 border border-gray-300 placeholder-gray-500 text-gray-900 focus:outline-none focus:ring-blue-500 focus:border-blue-500 focus:z-10 sm:text-sm"
                  placeholder="Email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
              >
                {loading ? 'Sending link...' : 'Send sign-in link'}
              </button>
            </form>
          )}

          <div className="mt-6">
            <button
              onClick={handleGoogleSignIn}
              disabled={loading}
              className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500"
            >
              Sign in with Google
            </button>
          </div>

          <div className="text-sm text-center mt-4">
            <Link href="/sign-up" className="font-medium text-blue-600 hover:text-blue-500">
              Don't have an account? Sign up
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
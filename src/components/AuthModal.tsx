import React, { useState } from 'react';
import { 
  X, 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  ShieldCheck, 
  ArrowRight, 
  CheckCircle2, 
  AlertCircle,
  Loader2,
  LogOut
} from 'lucide-react';
import { ViewMode } from '../types';
import { 
  auth, 
  googleProvider, 
  signInWithPopup, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  updateProfile,
  sendPasswordResetEmail,
  db
} from '../lib/firebase';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

interface AuthModalProps {
  currentView: ViewMode;
  onNavigate: (view: ViewMode) => void;
  onLoginSuccess: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  currentView,
  onNavigate,
  onLoginSuccess
}) => {
  const [tab, setTab] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [fullName, setFullName] = useState('');
  const [rememberMe, setRememberMe] = useState(true);

  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [showResetModal, setShowResetModal] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetLoading, setResetLoading] = useState(false);

  // Handle Google Sign-in (Gmail)
  const handleGoogleSignIn = async () => {
    setErrorMsg(null);
    setSuccessMsg(null);
    setGoogleLoading(true);

    try {
      const result = await signInWithPopup(auth, googleProvider);
      const user = result.user;

      // Save or update user profile in Firestore
      if (user) {
        await setDoc(doc(db, 'users', user.uid), {
          uid: user.uid,
          displayName: user.displayName || 'User',
          email: user.email,
          photoURL: user.photoURL || '',
          provider: 'google',
          lastLogin: serverTimestamp()
        }, { merge: true });
      }

      setSuccessMsg(`Welcome, ${user.displayName || user.email}! Login successful.`);
      setTimeout(() => {
        onLoginSuccess();
        onNavigate('home');
      }, 1000);
    } catch (err: any) {
      console.error('Google Sign In Error:', err);
      if (err.code === 'auth/popup-closed-by-user') {
        setErrorMsg('Sign in popup was closed before completion.');
      } else if (err.code === 'auth/cancelled-popup-request') {
        setErrorMsg('Sign in request was cancelled.');
      } else {
        setErrorMsg(err.message || 'Failed to sign in with Google.');
      }
    } finally {
      setGoogleLoading(false);
    }
  };

  // Handle Email/Password Login & Signup
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);
    setSuccessMsg(null);

    if (!email.trim() || !password.trim()) {
      setErrorMsg('Please enter both email and password.');
      return;
    }

    setLoading(true);

    try {
      if (tab === 'signup') {
        if (!fullName.trim()) {
          setErrorMsg('Please provide your full name.');
          setLoading(false);
          return;
        }

        // Create Firebase Auth User
        const userCredential = await createUserWithEmailAndPassword(auth, email.trim(), password);
        const user = userCredential.user;

        // Update profile display name
        await updateProfile(user, {
          displayName: fullName.trim()
        });

        // Store user document in Firestore
        await setDoc(doc(db, 'users', user.uid), {
          uid: user.uid,
          displayName: fullName.trim(),
          email: email.trim(),
          createdAt: serverTimestamp(),
          provider: 'password'
        });

        setSuccessMsg(`Account created successfully for ${fullName.trim()}! Logging in...`);
        setTimeout(() => {
          onLoginSuccess();
          onNavigate('home');
        }, 1200);

      } else {
        // Sign in existing user
        const userCredential = await signInWithEmailAndPassword(auth, email.trim(), password);
        const user = userCredential.user;

        setSuccessMsg(`Welcome back, ${user.displayName || user.email}!`);
        setTimeout(() => {
          onLoginSuccess();
          onNavigate('home');
        }, 1000);
      }
    } catch (err: any) {
      console.error('Auth Error:', err);
      let msg = 'Authentication failed. Please try again.';
      if (err.code === 'auth/invalid-credential' || err.code === 'auth/user-not-found' || err.code === 'auth/wrong-password') {
        msg = 'Invalid email or password.';
      } else if (err.code === 'auth/email-already-in-use') {
        msg = 'An account with this email already exists. Please Sign In instead.';
      } else if (err.code === 'auth/weak-password') {
        msg = 'Password should be at least 6 characters long.';
      } else if (err.code === 'auth/invalid-email') {
        msg = 'Please enter a valid email address.';
      }
      setErrorMsg(msg);
    } finally {
      setLoading(false);
    }
  };

  // Password Reset
  const handlePasswordReset = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!resetEmail.trim()) return;
    setResetLoading(true);
    setErrorMsg(null);
    try {
      await sendPasswordResetEmail(auth, resetEmail.trim());
      setSuccessMsg('Password reset email sent! Please check your inbox.');
      setShowResetModal(false);
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to send reset email.');
    } finally {
      setResetLoading(false);
    }
  };

  return (
    <div className="min-h-screen relative flex items-center justify-center p-4 bg-slate-950 overflow-hidden">
      
      {/* Background Graphic Image over Dhaka Skyline */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&q=80&w=1600" 
          alt="Dhaka Background"
          className="w-full h-full object-cover filter brightness-30 blur-xs scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-slate-900/60" />
      </div>

      {/* Main Glassmorphic Authentication Card */}
      <div className="relative z-10 max-w-md w-full bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-3xl shadow-2xl text-white space-y-6">
        
        {/* Header Logo */}
        <div className="text-center space-y-2">
          <div 
            onClick={() => onNavigate('home')}
            className="inline-flex items-center gap-2 cursor-pointer group"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-500 via-emerald-700 to-rose-600 p-0.5 shadow-md">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center text-white font-serif font-black text-lg">
                SB
              </div>
            </div>
            <span className="font-serif font-black text-2xl text-white tracking-tight">
              Sonar<span className="text-rose-500">Bangla</span>
            </span>
          </div>
          <p className="text-xs text-slate-300 font-medium">Global Bangladesh Heritage Marketplace Portal</p>
        </div>

        {/* Tab Switcher */}
        <div className="flex bg-black/40 p-1 rounded-2xl border border-white/10 text-xs font-bold">
          <button
            type="button"
            onClick={() => {
              setTab('login');
              setErrorMsg(null);
              setSuccessMsg(null);
            }}
            className={`flex-1 py-2.5 rounded-xl transition-all cursor-pointer ${
              tab === 'login' ? 'bg-rose-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Sign In
          </button>

          <button
            type="button"
            onClick={() => {
              setTab('signup');
              setErrorMsg(null);
              setSuccessMsg(null);
            }}
            className={`flex-1 py-2.5 rounded-xl transition-all cursor-pointer ${
              tab === 'signup' ? 'bg-rose-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            Create Account
          </button>
        </div>

        {/* Error / Success Notifications */}
        {errorMsg && (
          <div className="bg-rose-500/20 border border-rose-500/50 p-3 rounded-2xl text-xs text-rose-200 flex items-start gap-2 animate-in zoom-in-95">
            <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
            <span>{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="bg-emerald-500/20 border border-emerald-500/50 p-3 rounded-2xl text-xs text-emerald-200 flex items-start gap-2 animate-in zoom-in-95">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
            <span>{successMsg}</span>
          </div>
        )}

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="space-y-4 text-xs">
          {tab === 'signup' && (
            <div className="space-y-1">
              <label className="font-bold text-slate-200">Full Name</label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="e.g. Tanvir Hossain"
                className="w-full bg-slate-900/80 border border-white/20 rounded-xl px-3.5 py-3 text-white placeholder-slate-500 focus:outline-hidden focus:border-rose-500"
                required
              />
            </div>
          )}

          <div className="space-y-1">
            <label className="font-bold text-slate-200">Email Address</label>
            <div className="relative">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your.email@gmail.com"
                className="w-full bg-slate-900/80 border border-white/20 rounded-xl px-3.5 py-3 text-white placeholder-slate-500 focus:outline-hidden focus:border-rose-500 font-mono"
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex justify-between items-center">
              <label className="font-bold text-slate-200">Password</label>
              {tab === 'login' && (
                <button 
                  type="button" 
                  onClick={() => setShowResetModal(true)}
                  className="text-[11px] text-amber-300 hover:underline cursor-pointer"
                >
                  Forgot Password?
                </button>
              )}
            </div>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-900/80 border border-white/20 rounded-xl px-3.5 py-3 text-white placeholder-slate-500 focus:outline-hidden focus:border-rose-500 font-mono"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-slate-400 hover:text-white cursor-pointer"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <label className="flex items-center gap-2 text-slate-300 text-[11px] cursor-pointer pt-1">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="accent-rose-600 rounded-sm"
            />
            <span>Keep me logged in on this browser</span>
          </label>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-gradient-to-r from-emerald-600 via-emerald-700 to-rose-600 hover:opacity-95 text-white font-extrabold py-3.5 rounded-xl shadow-lg transition-all cursor-pointer text-xs uppercase tracking-wider flex items-center justify-center gap-2 disabled:opacity-50"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-white" />
                <span>Processing...</span>
              </>
            ) : (
              <>
                <span>{tab === 'login' ? 'Sign In to Marketplace' : 'Create Customer Account'}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Social Login Buttons */}
        <div className="space-y-3 pt-2 border-t border-white/10">
          <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-wider">
            Or Express Quick Login
          </p>

          <div className="space-y-2">
            {/* Google Sign In Button */}
            <button
              type="button"
              disabled={googleLoading}
              onClick={handleGoogleSignIn}
              className="w-full bg-white text-slate-900 hover:bg-slate-100 font-bold py-3 rounded-xl flex items-center justify-center gap-3 transition-all cursor-pointer shadow-md disabled:opacity-60"
            >
              {googleLoading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-slate-900" />
                  <span className="text-xs">Connecting Google Account...</span>
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
                    />
                  </svg>
                  <span className="text-xs">Continue with Gmail / Google</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Verified Seller / Artisan Highlight Card */}
        <div className="bg-emerald-950/80 p-3.5 rounded-2xl border border-emerald-500/40 text-xs space-y-1 text-emerald-200">
          <div className="flex items-center gap-1.5 font-bold text-amber-300">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Are you a Weaver or Artisan?</span>
          </div>
          <p className="text-[11px] text-slate-300 leading-snug">
            Join 1,200+ GI-certified Jamdani, Silk & Crafts producers selling directly to global buyers.
          </p>
        </div>

      </div>

      {/* Password Reset Modal */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 text-white p-6 rounded-3xl max-w-sm w-full space-y-4">
            <div className="flex justify-between items-center">
              <h3 className="font-bold text-sm">Reset Password</h3>
              <button onClick={() => setShowResetModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-300">
              Enter your registered Gmail or email address to receive a password reset link.
            </p>
            <form onSubmit={handlePasswordReset} className="space-y-3">
              <input
                type="email"
                value={resetEmail}
                onChange={(e) => setResetEmail(e.target.value)}
                placeholder="your.email@gmail.com"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white"
                required
              />
              <button
                type="submit"
                disabled={resetLoading}
                className="w-full bg-rose-600 hover:bg-rose-700 text-white font-bold py-2.5 rounded-xl text-xs"
              >
                {resetLoading ? 'Sending...' : 'Send Reset Link'}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};


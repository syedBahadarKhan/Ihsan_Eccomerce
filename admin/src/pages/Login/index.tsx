import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Lock, Mail, AlertCircle, ArrowRight, ShieldCheck } from 'lucide-react';
import { adminService } from '../../services/adminService';

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('bahadardeveloper@gmail.com');
  const [password, setPassword] = useState('Admin@123456');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const res = await adminService.login({ email, password });
      localStorage.setItem('techverse_admin_token', res.token);
      localStorage.setItem('techverse_admin_user', JSON.stringify(res.admin));
      navigate('/dashboard');
    } catch (err: any) {
      const msg =
        err.response?.data?.error?.message ||
        (!err.response || err.message === 'Network Error'
          ? 'Unable to connect to backend server. Please verify backend is running on port 5000.'
          : 'Authentication failed. Please verify credentials.');
      setErrorMessage(msg);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAFAFA] flex flex-col justify-center items-center px-4 py-12 font-sans">
      <div className="w-full max-w-md">
        
        {/* Header Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex w-12 h-12 rounded-2xl bg-brand-red items-center justify-center text-white font-black text-2xl shadow-md mb-3">
            T
          </div>
          <h1 className="text-2xl font-black text-brand-black tracking-tight">
            TECH<span className="text-brand-red">VERSE</span> ADMIN
          </h1>
          <p className="text-xs sm:text-sm text-brand-gray-500 mt-1 font-medium">
            Saudi Arabia E-Commerce & Dropshipping Operations
          </p>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl border border-brand-gray-200 shadow-card p-8">
          <div className="mb-6">
            <h2 className="text-lg font-bold text-brand-black">Sign In to Dashboard</h2>
            <p className="text-xs text-brand-gray-500 mt-0.5">
              Authorized admin staff and operations personnel only.
            </p>
          </div>

          {errorMessage && (
            <div className="mb-5 p-3 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2.5 text-xs text-brand-red font-medium">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{errorMessage}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-brand-black uppercase tracking-wider mb-1.5">
                Admin Email
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-brand-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="bahadardeveloper@gmail.com"
                  className="w-full h-11 pl-10 pr-3.5 bg-brand-gray-50 border border-brand-gray-300 rounded-xl text-xs text-brand-black placeholder:text-brand-gray-400 focus:outline-none focus:border-brand-red focus:bg-white transition-all font-medium"
                />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="block text-xs font-bold text-brand-black uppercase tracking-wider">
                  Password
                </label>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-brand-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full h-11 pl-10 pr-3.5 bg-brand-gray-50 border border-brand-gray-300 rounded-xl text-xs text-brand-black placeholder:text-brand-gray-400 focus:outline-none focus:border-brand-red focus:bg-white transition-all font-medium"
                />
              </div>
            </div>

            {/* Quick Demo Credentials Pill */}
            <div className="p-2.5 rounded-xl bg-brand-gray-50 border border-brand-gray-200 text-[11px] text-brand-gray-600 flex items-center justify-between">
              <div>
                <span className="font-bold text-brand-black">Demo Superadmin:</span> bahadardeveloper@gmail.com
              </div>
              <span className="text-[10px] bg-brand-gray-200 px-1.5 py-0.5 rounded font-mono font-bold text-brand-black">
                Admin@123456
              </span>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 rounded-xl bg-brand-red hover:bg-brand-red-hover active:scale-[0.99] text-white font-bold text-sm flex items-center justify-center gap-2 shadow-card hover:shadow-card-hover transition-all disabled:opacity-50 mt-2"
            >
              {isLoading ? (
                <span>Authenticating...</span>
              ) : (
                <>
                  <span>Sign In</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <div className="mt-6 pt-6 border-t border-brand-gray-100 flex items-center justify-center gap-2 text-xs text-brand-gray-500 font-medium">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            <span>256-bit encrypted administrative session</span>
          </div>
        </div>

      </div>
    </div>
  );
}

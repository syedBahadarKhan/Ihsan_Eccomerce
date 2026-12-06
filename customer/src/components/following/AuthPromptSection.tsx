import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Heart, Lock, Mail, User, AlertCircle, ArrowRight } from 'lucide-react';
import { followingService, CustomerUser } from '../../features/following/services/followingService';

interface AuthPromptSectionProps {
  onAuthenticated: (user: CustomerUser) => void;
}

export function AuthPromptSection({ onAuthenticated }: AuthPromptSectionProps) {
  const { t } = useTranslation();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setErrorMsg(null);

    try {
      const result =
        mode === 'login'
          ? await followingService.login(email, password)
          : await followingService.register(name, email, password);
      onAuthenticated(result.user);
    } catch (err: any) {
      const message =
        err.response?.data?.error?.message ||
        (!err.response ? t('following.errorDesc') : 'Authentication failed. Please try again.');
      setErrorMsg(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-12 bg-brand-gray-50 border-y border-brand-gray-200">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-brand-gray-200 rounded-3xl p-6 sm:p-10 shadow-subtle">
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-brand-red-light text-brand-red flex items-center justify-center mx-auto mb-4">
              <Heart className="w-7 h-7" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-brand-black tracking-tight">
              {t('following.signInTitle')}
            </h2>
            <p className="text-sm text-brand-gray-600 mt-2 max-w-lg mx-auto leading-relaxed">
              {t('following.signInDesc')}
            </p>
          </div>

          {/* Mode Tabs */}
          <div className="flex rounded-xl bg-brand-gray-100 p-1 max-w-sm mx-auto mb-6">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setErrorMsg(null);
              }}
              className={`flex-1 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all ${
                mode === 'login'
                  ? 'bg-white text-brand-black shadow-sm'
                  : 'text-brand-gray-600 hover:text-brand-black'
              }`}
            >
              {t('following.signInButton')}
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setErrorMsg(null);
              }}
              className={`flex-1 py-2 text-xs sm:text-sm font-bold rounded-lg transition-all ${
                mode === 'register'
                  ? 'bg-white text-brand-black shadow-sm'
                  : 'text-brand-gray-600 hover:text-brand-black'
              }`}
            >
              {t('following.createAccountButton')}
            </button>
          </div>

          {errorMsg && (
            <div className="max-w-md mx-auto mb-5 p-3 rounded-xl bg-red-50 border border-red-200 flex items-start gap-2 text-xs text-brand-red font-semibold">
              <AlertCircle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span>{errorMsg}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
            {mode === 'register' && (
              <div>
                <label className="block text-xs font-bold text-brand-black uppercase tracking-wider mb-1.5">
                  {t('following.nameLabel')}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-brand-gray-400 absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Mohammed Al-Qahtani"
                    className="w-full h-11 pl-10 pr-4 rtl:pl-4 rtl:pr-10 bg-brand-gray-50 border border-brand-gray-300 rounded-xl text-sm text-brand-black focus:outline-none focus:border-brand-red focus:bg-white transition-all"
                  />
                </div>
              </div>
            )}

            <div>
              <label className="block text-xs font-bold text-brand-black uppercase tracking-wider mb-1.5">
                {t('following.emailLabel')}
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-brand-gray-400 absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="customer@example.com"
                  className="w-full h-11 pl-10 pr-4 rtl:pl-4 rtl:pr-10 bg-brand-gray-50 border border-brand-gray-300 rounded-xl text-sm text-brand-black focus:outline-none focus:border-brand-red focus:bg-white transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-brand-black uppercase tracking-wider mb-1.5">
                {t('following.passwordLabel')}
              </label>
              <div className="relative">
                <Lock className="w-4 h-4 text-brand-gray-400 absolute left-3.5 rtl:left-auto rtl:right-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  minLength={6}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-11 pl-10 pr-4 rtl:pl-4 rtl:pr-10 bg-brand-gray-50 border border-brand-gray-300 rounded-xl text-sm text-brand-black focus:outline-none focus:border-brand-red focus:bg-white transition-all"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-11 rounded-xl bg-brand-red hover:bg-brand-red-hover text-white font-bold text-sm flex items-center justify-center gap-2 shadow-sm hover:shadow-md transition-all disabled:opacity-50"
            >
              <span>
                {isLoading
                  ? t('following.submitting')
                  : mode === 'login'
                  ? t('following.signInButton')
                  : t('following.createAccountButton')}
              </span>
              {!isLoading && <ArrowRight className="w-4 h-4 rtl:rotate-180" />}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

import React, { useState, useEffect, useCallback } from 'react';
import { ArrowRight, ShieldCheck, AlertCircle, Loader2, ChevronLeft, Delete } from 'lucide-react';
import { useAppData } from '../src/context/AppContext';
import { useAuth } from '../src/context/AuthContext';
import { User } from '@/types';

const LoginScreen: React.FC = () => {
  const { supabase, signInWithEmail, isLoading } = useAuth();
  const { orgProfile } = useAppData();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    
    try {
      // Check if supabase is actually initialized with real values
      const isPlaceholder = supabase?.supabaseUrl?.includes('placeholder');
      if (!supabase || isPlaceholder) {
        throw new Error('Authentication service is not configured. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your environment.');
      }

      const { error } = await signInWithEmail(email, password);

      if (error) {
        throw error;
      }
    } catch (err: any) {
      console.error('Login error:', err);
      setErrorMsg(err.message || 'An unexpected error occurred during login.');
    } finally {
      setLoading(false);
    }
  };

  const handleBiometricLogin = async () => {
    setLoading(true);
    setErrorMsg(null);
    
    try {
      const isPlaceholder = supabase?.supabaseUrl?.includes('placeholder');
      if (!supabase || isPlaceholder) {
        throw new Error('Authentication service is not configured. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY in your environment.');
      }

      const { error } = await supabase.auth.signInWithWebAuthn();

      if (error) {
        throw error;
      }
    } catch (err: any) {
      console.error('Biometric login error:', err);
      setErrorMsg(err.message || 'An unexpected error occurred during biometric login.');
    } finally {
      setLoading(false);
    }
  };

  const logoSrc = orgProfile?.logoUrl || '/logo.png';
  const orgName = orgProfile?.name || 'Kent Owl Academy';

  return (
    <div className="fixed inset-0 bg-slate-50 flex items-center justify-center p-4 z-[200] overflow-y-auto">
         <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#64748b 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
         
         <div className="bg-white w-full max-w-sm rounded-[2rem] shadow-2xl shadow-slate-200/50 border border-slate-100 overflow-hidden relative z-10 animate-in fade-in zoom-in-95 duration-500 my-auto">
             
             <div className="pt-8 pb-6 px-6 text-center bg-gradient-to-b from-white to-slate-50/50">
                 <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-slate-100 border border-slate-50">
                    <img src={logoSrc} alt="Logo" className="w-auto h-10 object-contain" />
                 </div>
                 
                 <h1 className="text-lg font-bold text-slate-900 tracking-tight">{orgName}</h1>
                 <p className="text-slate-400 text-[10px] font-bold uppercase tracking-widest mt-1">Management System</p>
             </div>

             <div className="px-6 pb-8">
                 <form onSubmit={handleLogin} className="space-y-4">
                     <div>
                         <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Email</label>
                         <input 
                             type="email"
                             value={email}
                             onChange={(e) => setEmail(e.target.value)}
                             className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 focus:outline-none focus:border-emerald-500 focus:bg-white transition-all"
                             placeholder="your@email.com"
                             required
                         />
                     </div>
                     <div>
                         <label className="text-xs font-bold text-slate-400 uppercase tracking-widest ml-1">Password</label>
                         <input 
                             type="password"
                             value={password}
                             onChange={(e) => setPassword(e.target.value)}
                             className="w-full bg-slate-50 border-2 border-slate-100 rounded-xl px-4 py-3 text-sm font-semibold text-slate-700 focus:outline-none focus:border-emerald-500 focus:bg-white transition-all"
                             placeholder="••••••••"
                             required
                         />
                     </div>

                     {errorMsg && (
                         <div className="bg-rose-50 border border-rose-100 rounded-xl p-3 mb-4 animate-in fade-in slide-in-from-top-2">
                             <p className="text-rose-600 text-[11px] font-bold text-center leading-tight">
                                 {errorMsg}
                             </p>
                         </div>
                     )}

                     <button 
                         type="submit"
                         disabled={loading}
                         className="w-full bg-slate-900 text-white rounded-xl py-3.5 font-bold flex items-center justify-center gap-2 hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-slate-900/20"
                     >
                         {loading ? <Loader2 className="animate-spin" size={18} /> : 'Login'}
                     </button>
                     <button 
                         type="button"
                         onClick={handleBiometricLogin}
                         disabled={loading}
                         className="w-full bg-emerald-600 text-white rounded-xl py-3.5 font-bold flex items-center justify-center gap-2 hover:bg-emerald-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-emerald-600/20"
                     >
                         {loading ? <Loader2 className="animate-spin" size={18} /> : 'Login with Biometrics'}
                     </button>
                 </form>
             </div>

             <div className="bg-slate-50 py-4 px-8 border-t border-slate-100 flex items-center justify-center gap-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                 <ShieldCheck size={12} className="text-emerald-500" /> Secure Environment
             </div>
         </div>
    </div>
  );
};

export default LoginScreen;

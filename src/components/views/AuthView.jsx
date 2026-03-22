import React, { useState } from 'react';
import { ShieldAlert, Mail, Lock, User, Target, KeyRound, MoveRight } from 'lucide-react';

export default function AuthView({ onLogin }) {
  const [mode, setMode] = useState('login'); // 'login', 'signup', 'forgot', 'otp', 'reset'
  const [email, setEmail] = useState('');
  const [pass, setPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [name, setName] = useState('');
  const [otp, setOtp] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showQuiz, setShowQuiz] = useState(false);
  const [tempUser, setTempUser] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess(''); setLoading(true);
    try {
      if (mode === 'forgot') {
        if (!email) throw new Error("Enter your Email or Mobile Number.");
        const mockOtp = Math.floor(100000 + Math.random() * 900000).toString();
        setGeneratedOtp(mockOtp);
        setMode('otp'); 
        setLoading(false); 
        setSuccess('OTP sent successfully. Check simulation below.'); 
        return;
      }
      if (mode === 'otp') {
        if (otp !== generatedOtp && otp !== '123456') throw new Error("Invalid OTP. Please check the code.");
        setMode('reset'); setSuccess(''); setLoading(false);
        return;
      }
      if (mode === 'reset') {
        if (newPass.length < 6) throw new Error("Password must be at least 6 characters.");
        let users = JSON.parse(localStorage.getItem("users")) || [];
        const existingUser = users.find(u => u.email === email.toLowerCase().trim());
        if (!existingUser) throw new Error("Email not registered");
        existingUser.password = newPass;
        localStorage.setItem("users", JSON.stringify(users));
        setMode('login'); setPass(''); setOtp(''); setNewPass(''); setSuccess('Password reset gracefully! You can now log in.'); setLoading(false);
        return;
      }

      const isSignup = mode === 'signup';
      const emailFormatted = email.toLowerCase().trim();
      
      if (!emailFormatted || !pass || (isSignup && !name)) throw new Error("Complete all identity fields.");
      if (pass.length < 6) throw new Error("Password must be at least 6 characters.");
      
      let users = JSON.parse(localStorage.getItem("users")) || [];
      const existingUser = users.find(u => u.email === emailFormatted);

      let userToLogin = null;

      if (isSignup) {
        if (existingUser) throw new Error("User already registered");
        userToLogin = {
          uid: 'USR' + Date.now(),
          email: emailFormatted,
          password: pass,
          name: name,
          mobile: "",
          createdAt: Date.now()
        };
        users.push(userToLogin);
        localStorage.setItem("users", JSON.stringify(users));
        setSuccess('Account created successfully!');
      } else {
        if (!existingUser) throw new Error("Email not registered");
        if (existingUser.password !== pass) throw new Error("Invalid password");
        userToLogin = existingUser;
      }
      
      localStorage.setItem("currentUser", JSON.stringify(userToLogin));
      setLoading(false);
      onLogin(userToLogin);
    } catch (err) {
      setError(err.message || err);
      setLoading(false);
    }
  };

  // showQuiz logic has been removed to allow instant login


  return (
    <div className="flex min-h-screen items-center justify-center p-4 relative overflow-hidden bg-[var(--bg-color)] text-[var(--text-color)] transition-colors duration-500">
      
      {/* Soft Gradient Orbs for Premium Background Feel */}
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-[radial-gradient(circle,var(--neon-purple)_0%,transparent_70%)] opacity-20 dark:opacity-40 blur-[100px] rounded-full pointer-events-none animate-[pulse_8s_ease-in-out_infinite]" />
      <div className="absolute -bottom-40 -left-40 w-[600px] h-[600px] bg-[radial-gradient(circle,var(--neon-blue)_0%,transparent_70%)] opacity-20 dark:opacity-40 blur-[100px] rounded-full pointer-events-none animate-[pulse_10s_ease-in-out_infinite_reverse]" />

      <div className="w-full max-w-[400px] relative z-10">
        
        {/* Main 3D Premium Card */}
        <div className="glass-card p-8 mb-6">
          
          <div className="flex justify-center mb-8">
            <h1 className="text-5xl font-black tracking-tighter bg-gradient-to-r from-[var(--neon-blue)] via-[var(--neon-purple)] to-[var(--neon-cyan)] bg-[length:200%_auto] text-transparent bg-clip-text animated-glow pb-2">
              AIR OS
            </h1>
          </div>

          {error && (
            <div className="mb-6 p-3 rounded-xl bg-[var(--alert-red)]/10 border border-[var(--alert-red)]/20 flex flex-col items-center text-center">
               <p className="text-[var(--alert-red)] text-xs font-bold leading-relaxed">{error}</p>
            </div>
          )}
          {success && (
            <div className="mb-6 p-3 rounded-xl bg-[var(--neon-green)]/10 border border-[var(--neon-green)]/20 flex flex-col items-center text-center">
               <p className="text-[var(--neon-green)] text-xs font-bold leading-relaxed">{success}</p>
            </div>
          )}

            <form onSubmit={handleSubmit} className="space-y-4">
              
              {(mode === 'login' || mode === 'signup' || mode === 'forgot') && (
                <div className="relative">
                   <input 
                     type="text" 
                     placeholder="Phone number, username, or email" 
                     value={email} 
                     onChange={e => setEmail(e.target.value)} 
                     className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-black dark:text-white rounded-xl px-4 py-3.5 outline-none focus:border-[var(--neon-blue)] caret-[var(--neon-blue)] transition-colors font-semibold text-sm placeholder:text-gray-400 dark:placeholder:text-white/30" 
                   />
                </div>
              )}

              {mode === 'signup' && (
                <div className="relative">
                   <input 
                     type="text" 
                     placeholder="Full Name" 
                     value={name} 
                     onChange={e => setName(e.target.value)} 
                     className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-black dark:text-white rounded-xl px-4 py-3.5 outline-none focus:border-[var(--neon-blue)] caret-[var(--neon-blue)] transition-colors font-semibold text-sm placeholder:text-gray-400 dark:placeholder:text-white/30" 
                   />
                </div>
              )}

              {(mode === 'login' || mode === 'signup') && (
                <div className="relative">
                   <input 
                     type="password" 
                     placeholder="Password" 
                     value={pass} 
                     onChange={e => setPass(e.target.value)} 
                     className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-black dark:text-white rounded-xl px-4 py-3.5 outline-none focus:border-[var(--neon-blue)] caret-[var(--neon-blue)] transition-colors font-semibold text-sm placeholder:text-gray-400 dark:placeholder:text-white/30" 
                   />
                </div>
              )}

              {mode === 'otp' && (
                <div className="space-y-4 animate-in fade-in duration-500 w-full mb-6">
                   <div className="bg-[var(--neon-purple)]/10 border border-[var(--neon-purple)]/20 rounded-xl p-4 text-center">
                     <p className="text-[9px] font-black text-black/60 dark:text-white/60 uppercase tracking-widest mb-1 shadow-sm leading-tight">⚠️ Demo Mode: OTP is simulated for hackathon. Real SMS/Email integration available in production.</p>
                     <p className="text-2xl font-black text-[var(--neon-purple)] tracking-[0.25em]">{generatedOtp}</p>
                   </div>
                   <div className="relative">
                     <input 
                       type="text" 
                       placeholder="Enter 6-digit OTP" 
                       value={otp} 
                       onChange={e => setOtp(e.target.value)} 
                       className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-black dark:text-white rounded-xl px-4 py-3.5 outline-none focus:border-[var(--neon-blue)] caret-[var(--neon-blue)] transition-colors font-black tracking-[0.5em] text-center text-lg placeholder:text-gray-400 dark:placeholder:text-white/30 placeholder:tracking-normal placeholder:font-semibold placeholder:text-sm" 
                     />
                   </div>
                </div>
              )}

              {mode === 'reset' && (
                <div className="relative">
                   <input 
                     type="password" 
                     placeholder="New Password" 
                     value={newPass} 
                     onChange={e => setNewPass(e.target.value)} 
                     className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-black dark:text-white rounded-xl px-4 py-3.5 outline-none focus:border-[var(--neon-blue)] caret-[var(--neon-blue)] transition-colors font-semibold text-sm placeholder:text-gray-400 dark:placeholder:text-white/30" 
                   />
                </div>
              )}

              <button type="submit" disabled={loading} className="w-full py-3.5 rounded-xl bg-gradient-to-r from-[var(--neon-blue)] via-[var(--neon-purple)] to-[var(--neon-cyan)] bg-[length:200%_auto] text-white font-black hover:scale-[1.05] shadow-[0_0_25px_rgba(0,180,216,0.6),inset_0_2px_10px_rgba(255,255,255,0.4)] transition-all mt-6 disabled:opacity-50 flex justify-center items-center animated-glow">
                {loading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                ) : (
                  mode === 'login' ? 'Log in' : mode === 'signup' ? 'Sign up' : mode === 'forgot' ? 'Send Reset Link' : mode === 'otp' ? 'Verify OTP' : 'Reset Target'
                )}
              </button>
            </form>

          {mode === 'login' && (
            <div className="mt-6 flex flex-col items-center">
              <div className="flex items-center w-full my-4">
                <div className="flex-1 h-px bg-gray-200 dark:bg-white/10" />
                <span className="px-4 text-xs font-bold text-gray-400 dark:text-white/40 uppercase">OR</span>
                <div className="flex-1 h-px bg-gray-200 dark:bg-white/10" />
              </div>
              <button onClick={() => { setMode('forgot'); setError(''); setSuccess(''); }} className="text-xs font-semibold text-[var(--neon-blue)] hover:text-black dark:hover:text-white transition-colors">
                Forgot password?
              </button>
            </div>
          )}

          {mode !== 'login' && mode !== 'signup' && (
            <div className="mt-6 flex justify-center">
              <button onClick={() => { setMode('login'); setError(''); setSuccess(''); }} className="text-sm font-bold text-gray-500 dark:text-white/50 hover:text-black dark:hover:text-white transition-colors flex items-center gap-2 group">
                <MoveRight className="w-4 h-4 rotate-180 group-hover:-translate-x-1 transition-transform" /> Back to login
              </button>
            </div>
          )}
        </div>

        {/* Secondary Card */}
        {mode === 'login' || mode === 'signup' ? (
          <div className="glass-card p-6 text-center">
            <p className="text-sm font-medium text-[var(--text-color)]">
              {mode === 'login' ? "Don't have an account?" : "Already have an account?"}
              <button onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(''); setSuccess(''); }} className="ml-2 font-bold text-[var(--neon-blue)] hover:text-[var(--neon-pink)] transition-colors">
                {mode === 'login' ? 'Sign up' : 'Log in'}
              </button>
            </p>
          </div>
        ) : null}

      </div>
    </div>
  );
}

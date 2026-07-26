import React, { useState } from 'react';
import { Lock, ShieldCheck, Key, UserCheck, X, Check, ArrowRight } from 'lucide-react';

export default function AuthModal({ isOpen, onClose }) {
  const [selectedRole, setSelectedRole] = useState('Enterprise Client');
  const [email, setEmail] = useState('client@enterprise-org.com');
  const [password, setPassword] = useState('••••••••••••');
  const [mfaCode, setMfaCode] = useState('849-201');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loggedInUser, setLoggedInUser] = useState(null);

  if (!isOpen) return null;

  const handleLogin = (e) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setTimeout(() => {
      setIsLoggingIn(false);
      setLoggedInUser({
        name: selectedRole === 'System Administrator' ? 'Alex Vance (Lead Architect)' : 'Jordan Smith (Brand Lead)',
        email,
        role: selectedRole,
        token: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkFsdmEiLCJpYXQiOjE1MTYyMzkwMjJ9'
      });
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <div className="glass-panel max-w-md w-full rounded-2xl border border-origin-cyan/40 p-6 md:p-8 space-y-6 shadow-2xl relative">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-6 right-6 p-2 rounded-lg bg-origin-card border border-origin-border text-slate-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div>
          <div className="flex items-center gap-2 text-origin-cyan text-xs font-mono uppercase tracking-widest">
            <Lock className="w-3.5 h-3.5" />
            OAuth 2.0 / JWT Auth Portal (SRS Section 3.3)
          </div>
          <h3 className="text-2xl font-black text-white mt-1">Client Portal Access</h3>
          <p className="text-xs text-slate-400 mt-1">
            Enforced Role-Based Access Control (RBAC) with TLS 1.3 encryption.
          </p>
        </div>

        {loggedInUser ? (
          /* Authenticated State Display */
          <div className="space-y-4 text-center py-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/40 flex items-center justify-center mx-auto">
              <UserCheck className="w-8 h-8" />
            </div>

            <div>
              <div className="font-bold text-white text-lg">{loggedInUser.name}</div>
              <div className="text-xs text-origin-cyan font-mono">{loggedInUser.role}</div>
              <div className="text-[11px] text-slate-400 mt-1">{loggedInUser.email}</div>
            </div>

            <div className="p-3 bg-origin-black rounded-lg border border-slate-800 text-[10px] font-mono text-slate-400 break-all text-left">
              <span className="text-emerald-400 font-bold block mb-0.5">&gt; JWT TOKEN ISSUED (200 OK):</span>
              {loggedInUser.token.substring(0, 45)}...
            </div>

            <button
              onClick={() => {
                setLoggedInUser(null);
                onClose();
              }}
              className="w-full py-2.5 rounded-xl bg-origin-cyan text-origin-black font-extrabold text-xs uppercase"
            >
              Return to Platform Demo
            </button>
          </div>
        ) : (
          /* Login Form */
          <form onSubmit={handleLogin} className="space-y-4">
            
            {/* RBAC Role Selector */}
            <div>
              <label className="text-xs font-mono text-slate-400 block mb-1.5">Select Role (RBAC System)</label>
              <div className="grid grid-cols-3 gap-2">
                {['Enterprise Client', 'Brand Specialist', 'System Admin'].map((role) => (
                  <button
                    key={role}
                    type="button"
                    onClick={() => setSelectedRole(role)}
                    className={`py-2 px-1 text-[10px] font-bold rounded-lg border transition-all text-center ${
                      selectedRole === role
                        ? 'bg-origin-cyan text-origin-black border-origin-cyan font-black'
                        : 'bg-origin-card text-slate-400 border-origin-border hover:text-white'
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            {/* Email Input */}
            <div>
              <label className="text-xs font-mono text-slate-400 block mb-1">Corporate Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-origin-card border border-origin-border rounded-lg px-3 py-2 text-xs text-white focus:border-origin-cyan outline-none"
              />
            </div>

            {/* Password Input */}
            <div>
              <label className="text-xs font-mono text-slate-400 block mb-1">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full bg-origin-card border border-origin-border rounded-lg px-3 py-2 text-xs text-white focus:border-origin-cyan outline-none"
              />
            </div>

            {/* MFA Code if Admin */}
            {selectedRole === 'System Admin' && (
              <div>
                <label className="text-xs font-mono text-origin-cyan block mb-1">MFA Security Token (Compulsory for Admin)</label>
                <input
                  type="text"
                  value={mfaCode}
                  onChange={(e) => setMfaCode(e.target.value)}
                  className="w-full bg-origin-card border border-origin-cyan/40 rounded-lg px-3 py-2 text-xs text-white font-mono outline-none"
                />
              </div>
            )}

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-3 rounded-xl bg-origin-electric hover:bg-blue-600 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-glow-electric transition-all"
            >
              {isLoggingIn ? (
                <span>Authenticating JWT...</span>
              ) : (
                <>
                  <span>Sign In to Portal</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>

            <div className="pt-2 text-center text-[10px] text-slate-500 flex items-center justify-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-origin-cyan" />
              AES-256 Encrypted Storage &bull; TLS 1.3 Protocol
            </div>

          </form>
        )}

      </div>
    </div>
  );
}

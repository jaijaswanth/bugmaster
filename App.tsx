
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import BugTracker from './pages/BugTracker';
import RequirementTraceability from './pages/RequirementTraceability';
import { User, UserRole } from './types';
import { db } from './services/db';
import { Lock, LogIn, ShieldCheck } from 'lucide-react';

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('bm_session');
    if (saved) {
      setUser(JSON.parse(saved));
    }
    setLoading(false);
  }, []);

  const handleLogin = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const mockUser = db.getUsers()[1]; // Logging in as Sara Tester for demo
    setUser(mockUser);
    localStorage.setItem('bm_session', JSON.stringify(mockUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('bm_session');
  };

  if (loading) return null;

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 p-6">
        <div className="w-full max-w-md">
          <div className="text-center mb-10">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-indigo-600 rounded-3xl shadow-2xl shadow-indigo-500/20 mb-6">
              <ShieldCheck className="text-white w-10 h-10" />
            </div>
            <h1 className="text-3xl font-black text-white tracking-tight">BugMaster</h1>
            <p className="text-slate-400 mt-2 font-medium">Enterprise QA Management Suite</p>
          </div>

          <div className="bg-white p-10 rounded-[2rem] shadow-2xl">
            <h2 className="text-xl font-bold text-slate-800 mb-8 flex items-center gap-2">
              <Lock size={20} className="text-indigo-600" />
              Sign In
            </h2>
            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Username / Email</label>
                <input 
                  type="text" 
                  defaultValue="sara@bugmaster.com"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all" 
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-slate-700 mb-2">Password</label>
                <input 
                  type="password" 
                  defaultValue="••••••••"
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500 transition-all" 
                />
              </div>
              <button 
                type="submit"
                className="w-full py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 shadow-xl shadow-indigo-100 transition-all flex items-center justify-center gap-2"
              >
                <LogIn size={20} />
                Access System
              </button>
            </form>
            <div className="mt-8 pt-8 border-t border-slate-100 text-center">
              <p className="text-xs text-slate-400 font-bold uppercase tracking-widest">Single Sign-On Enabled</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <HashRouter>
      <Layout user={user} onLogout={handleLogout}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/bugs" element={<BugTracker user={user} />} />
          <Route path="/rtm" element={<RequirementTraceability />} />
          <Route path="/requirements" element={<div className="p-12 text-center bg-white rounded-3xl border border-slate-200">Module Coming Soon: Requirement Management</div>} />
          <Route path="/testcases" element={<div className="p-12 text-center bg-white rounded-3xl border border-slate-200">Module Coming Soon: Test Case Studio</div>} />
          <Route path="/projects" element={<div className="p-12 text-center bg-white rounded-3xl border border-slate-200">Module Coming Soon: Project Settings</div>} />
          <Route path="/activity" element={<div className="p-12 text-center bg-white rounded-3xl border border-slate-200">Module Coming Soon: Full Audit Logs</div>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Layout>
    </HashRouter>
  );
};

export default App;

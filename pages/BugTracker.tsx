
import React, { useState } from 'react';
import { db } from '../services/db';
import { Bug, BugSeverity, BugStatus } from '../types';
import { AlertTriangle, Search, Plus, Filter, AlertCircle } from 'lucide-react';
import { detectDuplicateBug } from '../services/gemini';

const BugTracker: React.FC<{ user: any }> = ({ user }) => {
  const [bugs, setBugs] = useState(db.getBugs());
  const [showModal, setShowModal] = useState(false);
  const [newBug, setNewBug] = useState({ title: '', description: '', severity: BugSeverity.MINOR });
  const [duplicateCheck, setDuplicateCheck] = useState<{ isDuplicate: boolean; reason: string } | null>(null);
  const [checking, setChecking] = useState(false);

  const handleCreate = async () => {
    setChecking(true);
    const result = await detectDuplicateBug(newBug.title, bugs.map(b => ({ title: b.title, id: b.id })));
    setChecking(false);

    if (result?.isDuplicate && result?.confidence > 0.7) {
      setDuplicateCheck(result);
      return;
    }

    const bug: Bug = {
      id: `BUG-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      projectId: 'p1',
      title: newBug.title,
      description: newBug.description,
      severity: newBug.severity,
      status: BugStatus.OPEN,
      reporterId: user.id,
      createdAt: new Date().toISOString()
    };
    db.addBug(bug);
    setBugs([...db.getBugs()]);
    setShowModal(false);
    setNewBug({ title: '', description: '', severity: BugSeverity.MINOR });
    setDuplicateCheck(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input 
            type="text" 
            placeholder="Search defects by title or ID..." 
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none transition-all"
          />
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 text-slate-600 font-medium hover:bg-slate-100 rounded-xl transition-colors">
            <Filter size={18} />
            Filter
          </button>
          <button 
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 px-6 py-2 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-200 transition-all"
          >
            <Plus size={18} />
            New Defect
          </button>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">ID</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Defect Details</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Severity</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Reporter</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {bugs.map((bug) => (
              <tr key={bug.id} className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-mono text-xs font-bold text-indigo-600">{bug.id}</td>
                <td className="px-6 py-4">
                  <div className="font-semibold text-slate-800">{bug.title}</div>
                  <div className="text-xs text-slate-500 mt-1 line-clamp-1">{bug.description}</div>
                </td>
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 text-[10px] font-bold rounded-md uppercase tracking-wider ${
                    bug.severity === BugSeverity.CRITICAL ? 'bg-red-100 text-red-700' :
                    bug.severity === BugSeverity.MAJOR ? 'bg-orange-100 text-orange-700' :
                    'bg-blue-100 text-blue-700'
                  }`}>
                    {bug.severity}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-xs font-medium rounded-full ${
                    bug.status === BugStatus.CLOSED ? 'bg-emerald-100 text-emerald-700' :
                    bug.status === BugStatus.OPEN ? 'bg-amber-100 text-amber-700' :
                    'bg-slate-100 text-slate-700'
                  }`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${
                      bug.status === BugStatus.CLOSED ? 'bg-emerald-500' :
                      bug.status === BugStatus.OPEN ? 'bg-amber-500' : 'bg-slate-500'
                    }`} />
                    {bug.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-6 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-[10px] font-bold">
                      {bug.reporterId === 'u2' ? 'ST' : 'AD'}
                    </div>
                    <span className="text-sm text-slate-600 font-medium">
                      {bug.reporterId === 'u2' ? 'Sara Tester' : 'Admin'}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <button className="text-slate-400 hover:text-indigo-600 font-medium text-sm">View</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* New Bug Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-8">
              <div className="flex items-center justify-between mb-8">
                <h3 className="text-2xl font-bold text-slate-900">Report New Defect</h3>
                <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-600">
                  ✕
                </button>
              </div>

              {duplicateCheck && (
                <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-2xl flex gap-3">
                  <AlertCircle className="text-amber-600 shrink-0" />
                  <div>
                    <p className="text-sm font-bold text-amber-900">AI Warning: Potential Duplicate</p>
                    <p className="text-xs text-amber-700 mt-1">{duplicateCheck.reason}</p>
                    <button 
                      onClick={() => setDuplicateCheck(null)} 
                      className="mt-3 px-3 py-1 bg-amber-200 text-amber-800 text-xs font-bold rounded-lg hover:bg-amber-300 transition-colors"
                    >
                      Report as Unique Anyway
                    </button>
                  </div>
                </div>
              )}

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Defect Title</label>
                  <input 
                    type="text" 
                    value={newBug.title}
                    onChange={e => setNewBug({ ...newBug, title: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500" 
                    placeholder="e.g., Checkout button unresponsive on mobile"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-700 mb-2">Description / Repro Steps</label>
                  <textarea 
                    rows={4}
                    value={newBug.description}
                    onChange={e => setNewBug({ ...newBug, description: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-indigo-500"
                    placeholder="1. Go to cart... 2. Click checkout..."
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Severity</label>
                    <select 
                      value={newBug.severity}
                      onChange={e => setNewBug({ ...newBug, severity: e.target.value as BugSeverity })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none"
                    >
                      <option value={BugSeverity.CRITICAL}>Critical</option>
                      <option value={BugSeverity.MAJOR}>Major</option>
                      <option value={BugSeverity.MINOR}>Minor</option>
                      <option value={BugSeverity.TRIVIAL}>Trivial</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex gap-4">
                <button 
                  onClick={() => setShowModal(false)}
                  className="flex-1 px-6 py-3 border border-slate-200 text-slate-600 font-bold rounded-xl hover:bg-slate-50 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleCreate}
                  disabled={checking || !newBug.title}
                  className="flex-1 px-6 py-3 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all disabled:opacity-50"
                >
                  {checking ? 'Analyzing Duplicate...' : 'Create Defect'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default BugTracker;

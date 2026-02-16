
import React from 'react';
import { db } from '../services/db';
import { Layers, CheckCircle, XCircle, AlertCircle } from 'lucide-react';

const RequirementTraceability: React.FC = () => {
  const requirements = db.getRequirements();
  const testCases = db.getTestCases();
  const bugs = db.getBugs();

  return (
    <div className="space-y-6">
      <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold text-slate-800">Traceability Matrix</h3>
          <p className="text-sm text-slate-500 mt-1">Cross-referencing Requirements, Test Cases, and Defects.</p>
        </div>
        <div className="bg-indigo-50 text-indigo-700 px-4 py-2 rounded-xl flex items-center gap-2 font-bold text-sm">
          <Layers size={18} />
          Full Coverage
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Requirement</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Mapped Test Cases</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Execution Status</th>
              <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Linked Bugs</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {requirements.map((req) => {
              const mappedTests = testCases.filter(tc => tc.requirementId === req.id);
              const linkedBugs = bugs.filter(b => mappedTests.some(tc => tc.id === b.testCaseId) || b.requirementId === req.id);
              
              return (
                <tr key={req.id} className="hover:bg-slate-50/50 transition-colors align-top">
                  <td className="px-6 py-6 max-w-xs">
                    <div className="text-xs font-mono font-bold text-slate-400 mb-1">{req.id}</div>
                    <div className="font-bold text-slate-800 leading-tight">{req.title}</div>
                    <div className="text-xs text-slate-500 mt-1 line-clamp-2">{req.description}</div>
                  </td>
                  <td className="px-6 py-6">
                    <div className="space-y-2">
                      {mappedTests.slice(0, 3).map(tc => (
                        <div key={tc.id} className="text-xs bg-slate-100 px-2 py-1 rounded border border-slate-200 text-slate-600 truncate font-medium">
                          {tc.id}: {tc.title}
                        </div>
                      ))}
                      {mappedTests.length > 3 && (
                        <div className="text-[10px] text-slate-400 font-bold px-2 italic">
                          + {mappedTests.length - 3} more test cases
                        </div>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex flex-wrap gap-2">
                      {mappedTests.every(t => t.status === 'PASSED') ? (
                        <span className="flex items-center gap-1.5 px-2 py-1 bg-emerald-50 text-emerald-700 rounded-lg text-xs font-bold">
                          <CheckCircle size={14} /> Full Pass
                        </span>
                      ) : (
                        <span className="flex items-center gap-1.5 px-2 py-1 bg-amber-50 text-amber-700 rounded-lg text-xs font-bold">
                          <AlertCircle size={14} /> At Risk
                        </span>
                      )}
                    </div>
                  </td>
                  <td className="px-6 py-6">
                    <div className="flex flex-wrap gap-1.5">
                      {linkedBugs.length > 0 ? linkedBugs.map(b => (
                        <div key={b.id} className="w-8 h-8 rounded-lg bg-red-100 text-red-600 flex items-center justify-center font-bold text-[10px] border border-red-200 cursor-help group relative" title={b.title}>
                          {b.id.slice(-2)}
                        </div>
                      )) : (
                        <span className="text-slate-300 italic text-xs">No defects</span>
                      )}
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default RequirementTraceability;


import React, { useMemo } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend
} from 'recharts';
import { Bug, TestCase, ExecutionStatus, BugSeverity, BugStatus } from '../types';
import { db } from '../services/db';
// Added missing Activity icon to the imports
import { TrendingUp, AlertCircle, CheckCircle2, FlaskConical, Activity } from 'lucide-react';

const COLORS = ['#6366f1', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

const Dashboard: React.FC = () => {
  const bugs = db.getBugs();
  const testCases = db.getTestCases();

  const stats = useMemo(() => {
    const totalBugs = bugs.length;
    const openBugs = bugs.filter(b => b.status === BugStatus.OPEN).length;
    const passRate = (testCases.filter(tc => tc.status === ExecutionStatus.PASSED).length / testCases.length) * 100;
    const coverage = (testCases.length / 50) * 100; // Assuming 50 is target

    return [
      { label: 'Total Bugs', value: totalBugs, icon: <AlertCircle className="text-red-500" />, sub: `${openBugs} Open` },
      { label: 'Pass Rate', value: `${passRate.toFixed(1)}%`, icon: <CheckCircle2 className="text-emerald-500" />, sub: 'Of executed tests' },
      { label: 'Test Coverage', value: `${coverage.toFixed(1)}%`, icon: <FlaskConical className="text-indigo-500" />, sub: 'Requirements covered' },
      { label: 'Defect Density', value: (totalBugs / 10).toFixed(2), icon: <TrendingUp className="text-amber-500" />, sub: 'Bugs per feature' },
    ];
  }, [bugs, testCases]);

  const severityData = useMemo(() => {
    const counts: Record<string, number> = {};
    bugs.forEach(b => counts[b.severity] = (counts[b.severity] || 0) + 1);
    return Object.keys(counts).map(key => ({ name: key, value: counts[key] }));
  }, [bugs]);

  const statusData = useMemo(() => {
    const counts: Record<string, number> = {};
    bugs.forEach(b => counts[b.status] = (counts[b.status] || 0) + 1);
    return Object.keys(counts).map(key => ({ name: key, value: counts[key] }));
  }, [bugs]);

  return (
    <div className="space-y-8">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-slate-50 rounded-xl">{stat.icon}</div>
              <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{stat.label}</span>
            </div>
            <p className="text-3xl font-bold text-slate-900">{stat.value}</p>
            <p className="text-sm text-slate-500 mt-1 font-medium">{stat.sub}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Bugs by Severity */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Bugs by Severity</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={severityData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                  cursor={{ fill: '#f1f5f9' }}
                />
                <Bar dataKey="value" fill="#6366f1" radius={[8, 8, 0, 0]} barSize={40} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Bug Status Distribution */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-lg font-bold text-slate-800 mb-6">Execution Status Distribution</h3>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={80}
                  paddingAngle={8}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend verticalAlign="bottom" height={36}/>
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Activity Log Preview */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
        <h3 className="text-lg font-bold text-slate-800 mb-6">Recent Activity</h3>
        <div className="space-y-4">
          {db.getLogs().slice(0, 5).map(log => (
            <div key={log.id} className="flex gap-4 p-4 hover:bg-slate-50 rounded-xl transition-colors border border-transparent hover:border-slate-100">
              <div className="bg-indigo-100 text-indigo-600 p-2 rounded-full h-fit">
                <Activity size={16} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-900">{log.action}</p>
                <p className="text-xs text-slate-500 mt-0.5">{log.details}</p>
                <p className="text-[10px] text-slate-400 mt-1 uppercase font-bold">{new Date(log.timestamp).toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

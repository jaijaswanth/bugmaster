
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  FolderKanban, 
  BookOpen, 
  TestTube2, 
  Bug as BugIcon, 
  Activity, 
  Layers,
  LogOut,
  User as UserIcon
} from 'lucide-react';
import { UserRole, User } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  user: User;
  onLogout: () => void;
}

const NavLink: React.FC<{ to: string, icon: React.ReactNode, label: string, active: boolean }> = ({ to, icon, label, active }) => (
  <Link 
    to={to} 
    className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
      active ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-400 hover:bg-slate-800 hover:text-white'
    }`}
  >
    {icon}
    <span className="font-medium">{label}</span>
  </Link>
);

const Layout: React.FC<LayoutProps> = ({ children, user, onLogout }) => {
  const location = useLocation();

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-slate-900 flex flex-col sticky top-0 h-screen shadow-xl z-20">
        <div className="p-6">
          <div className="flex items-center gap-2 mb-8">
            <div className="bg-indigo-600 p-2 rounded-lg">
              <BugIcon className="text-white w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold text-white tracking-tight">BugMaster</h1>
          </div>

          <nav className="space-y-1">
            <NavLink to="/" icon={<LayoutDashboard size={20} />} label="Dashboard" active={location.pathname === '/'} />
            <NavLink to="/projects" icon={<FolderKanban size={20} />} label="Projects" active={location.pathname === '/projects'} />
            <NavLink to="/requirements" icon={<BookOpen size={20} />} label="Requirements" active={location.pathname === '/requirements'} />
            <NavLink to="/testcases" icon={<TestTube2 size={20} />} label="Test Cases" active={location.pathname === '/testcases'} />
            <NavLink to="/bugs" icon={<BugIcon size={20} />} label="Bug Tracking" active={location.pathname === '/bugs'} />
            <NavLink to="/rtm" icon={<Layers size={20} />} label="Traceability Matrix" active={location.pathname === '/rtm'} />
            <NavLink to="/activity" icon={<Activity size={20} />} label="Activity Logs" active={location.pathname === '/activity'} />
          </nav>
        </div>

        <div className="mt-auto p-4 border-t border-slate-800">
          <div className="flex items-center gap-3 p-3 bg-slate-800/50 rounded-xl mb-3">
            <img src={user.avatar} className="w-10 h-10 rounded-full border-2 border-indigo-500" alt="avatar" />
            <div className="overflow-hidden">
              <p className="text-sm font-semibold text-white truncate">{user.name}</p>
              <p className="text-xs text-indigo-400 font-medium">{user.role}</p>
            </div>
          </div>
          <button 
            onClick={onLogout}
            className="flex items-center gap-2 w-full px-4 py-2 text-slate-400 hover:text-red-400 transition-colors text-sm font-medium"
          >
            <LogOut size={18} />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8 sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <h2 className="text-lg font-semibold text-slate-800">
              {location.pathname === '/' ? 'Overview Dashboard' : 
               location.pathname.substring(1).charAt(0).toUpperCase() + location.pathname.substring(2)}
            </h2>
          </div>
          <div className="flex items-center gap-4">
             <div className="px-3 py-1 bg-indigo-50 text-indigo-700 text-xs font-bold rounded-full uppercase tracking-wider">
               {user.role} Access
             </div>
             <button className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors">
               <UserIcon size={20} />
             </button>
          </div>
        </header>

        <div className="p-8 overflow-y-auto flex-1">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;

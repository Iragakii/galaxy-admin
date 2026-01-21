import type { FC } from 'react';

interface SidebarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const Sidebar: FC<SidebarProps> = ({ activeTab, onTabChange }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '', count: null },
    { id: 'users', label: 'Users', icon: '', count: 12 },
    { id: 'services', label: 'Services', icon: "", count: 45 },
    { id: 'orders', label: 'Orders', icon:"" , count: 45 },
    { id: 'analytics', label: 'Analytics', icon:"" , count: 45 },
    { id: 'settings', label: 'Settings', icon:"" , count: null },
  ];

  const handleLogout = () => {
    localStorage.removeItem('user');
    window.location.href = '/';
  };

  return (
    <div className="w-64 lg:w-72 bg-black/30 backdrop-blur-2xl border-r border-white/10 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-white/10">
        <div className="flex items-center space-x-3 animate-slideRight">
          <div className="w-10 h-10 rounded-xl bg-linear-to-br from-purple-500 to-blue-500 flex items-center justify-center text-xl animate-pulse">
            🌌
          </div>
          <div>
            <h1 className="text-xl font-bold bg-linear-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              GalaxyPay
            </h1>
            <p className="text-xs text-white/60">Admin Dashboard</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
        {menuItems.map((item, index) => (
          <button
            key={item.id}
            onClick={() => onTabChange(item.id)}
            className={`cursor-pointer w-full flex items-center justify-between p-3 rounded-xl transition-all duration-300 transform hover:translate-x-2 animate-fadeInUp ${
              activeTab === item.id
                ? 'bg-linear-to-r from-purple-500/30 to-blue-500/30 border border-white/10 shadow-xl shadow-purple-500/20'
                : 'hover:bg-white/5'
            }`}
            style={{ animationDelay: `${index * 50}ms` }}
          >
            <div className="flex items-center space-x-3">
              <span className="text-lg">{item.icon}</span>
              <span className="font-medium text-white/90">{item.label}</span>
            </div>
            {item.count !== null && (
              <span className="px-2.5 py-1 text-xs font-bold rounded-full bg-linear-to-r from-purple-500 to-blue-500 animate-pulse min-w-8 text-center">
                {item.count}
              </span>
            )}
          </button>
        ))}
      </nav>

      {/* User Profile & Logout */}
      <div className="p-4 border-t border-white/10 space-y-4">
        <div className="p-4 rounded-xl bg-linear-to-br from-purple-500/10 to-blue-500/10 border border-white/10 backdrop-blur-sm">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <div className="w-12 h-12 rounded-full bg-linear-to-br from-purple-400 to-blue-400 flex items-center justify-center text-xl">
                <img src="/admin.svg" alt="" className="w-10 h-10" />
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-black/80"></div>
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-white">Admin User</h4>
              <p className="text-sm text-white/60">admin@galaxypay.edu</p>
            </div>
          </div>
        </div>
        
        <button
          onClick={handleLogout}
          className= "cursor-pointer w-full p-3 rounded-xl bg-linear-to-r from-red-500/10 to-pink-500/10 border border-red-500/20 text-red-400 font-medium hover:bg-red-500/20 transition-all duration-300 flex items-center justify-center gap-2"
        >
          <span>🚪</span>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
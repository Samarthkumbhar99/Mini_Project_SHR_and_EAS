import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Users, 
  FileText, 
  AlertTriangle, 
  LogOut,
  Activity,
  UserPlus,
  Search,
  TrendingUp
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

const Sidebar = () => {
  const { logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Failed to log out:', error);
    }
  };

  const navItems = [
    {
      to: '/dashboard',
      icon: LayoutDashboard,
      label: 'Admin Dashboard',
      description: 'Overview & KPIs'
    },
    {
      to: '/patients',
      icon: Users,
      label: 'Patient Management',
      description: 'Add & Search Patients'
    },
    {
      to: '/ehr',
      icon: FileText,
      label: 'EHR/EMR',
      description: 'Health Records'
    },
    {
      to: '/emergency',
      icon: AlertTriangle,
      label: 'Emergency Alerts',
      description: 'Real-time Alerts'
    }
  ];



  const quickActions = [
    {
      to: '/patients/add',
      icon: UserPlus,
      label: 'Add Patient',
      color: 'bg-green-500 hover:bg-green-600'
    },
    {
      to: '/patients/search',
      icon: Search,
      label: 'Search Patient',
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      to: '/emergency/new',
      icon: AlertTriangle,
      label: 'Emergency Entry',
      color: 'bg-red-500 hover:bg-red-600'
    }
  ];

  return (
    <div className="bg-gray-900 text-white w-64 min-h-screen flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-gray-700">
        <div className="flex items-center space-x-2">
          <Activity className="h-8 w-8 text-blue-400" />
          <div>
            <h1 className="text-xl font-bold">HealthCare</h1>
            <p className="text-sm text-gray-400">Management System</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <div className="space-y-2">
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
            Main Navigation
          </h3>
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                  }`
                }
              >
                <Icon className="h-5 w-5" />
                <div>
                  <div className="font-medium">{item.label}</div>
                  <div className="text-xs text-gray-400">{item.description}</div>
                </div>
              </NavLink>
            );
          })}
        </div>



        {/* Quick Actions */}
        <div className="mt-8">
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">
            Quick Actions
          </h3>
          <div className="space-y-2">
            {quickActions.map((action) => {
              const Icon = action.icon;
              return (
                <NavLink
                  key={action.to}
                  to={action.to}
                  className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-white text-sm font-medium transition-colors ${action.color}`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{action.label}</span>
                </NavLink>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-gray-700">
        <button
          onClick={handleLogout}
          className="flex items-center space-x-2 w-full px-3 py-2 text-gray-300 hover:bg-gray-800 hover:text-white rounded-lg transition-colors"
        >
          <LogOut className="h-5 w-5" />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;

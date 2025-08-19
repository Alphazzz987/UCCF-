import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  Users, 
  FileText, 
  Image, 
  Play, 
  Mail, 
  Settings,
  Building2,
  Heart,
  Info,
  DollarSign
} from 'lucide-react';

const AdminSidebar: React.FC = () => {
  const location = useLocation();

  const menuItems = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: Home },
    { name: 'Home Page', path: '/admin/home', icon: Home },
    { name: 'About Us', path: '/admin/about', icon: Info },
    { name: 'Programs', path: '/admin/programs', icon: FileText },
    { name: 'Donate', path: '/admin/donate', icon: DollarSign },
    { name: 'Gallery', path: '/admin/gallery', icon: Image },
    { name: 'Media', path: '/admin/media', icon: Play },
    { name: 'Hero Section', path: '/admin/hero', icon: Image },
    { name: 'Success Stories', path: '/admin/success-stories', icon: Heart },
    { name: 'Contact', path: '/admin/contact', icon: Mail },
    { name: 'Users', path: '/admin/users', icon: Users }
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="bg-white border-r border-gray-200 w-64 min-h-screen p-6 shadow-sm">
      <Link to="/admin/dashboard" className="flex items-center space-x-3 mb-8 pb-6 border-b border-gray-100">
        <div className="w-10 h-10 bg-orange-500 rounded-lg flex items-center justify-center">
          <Building2 className="w-6 h-6 text-white" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-gray-800">UCCF Admin</h2>
          <p className="text-gray-500 text-sm">Content Management</p>
        </div>
      </Link>

      <nav className="space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`flex items-center space-x-3 p-3 rounded-lg transition-colors duration-200 ${
              isActive(item.path)
                ? 'bg-orange-50 text-orange-600 border-r-2 border-orange-500'
                : 'text-gray-600 hover:text-gray-800 hover:bg-gray-50'
            }`}
          >
            <item.icon className="w-5 h-5" />
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>

      <div className="mt-8 pt-8 border-t border-gray-200">
        <Link
          to="/"
          className="flex items-center space-x-3 p-3 rounded-lg text-gray-600 hover:text-gray-800 hover:bg-gray-50 transition-colors duration-200"
        >
          <Home className="w-5 h-5" />
          <span>Back to Website</span>
        </Link>
      </div>
    </div>
  );
};

export default AdminSidebar;
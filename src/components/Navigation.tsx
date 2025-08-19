import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown } from 'lucide-react';
import { NavigationItem } from '../types';

interface NavigationProps {
  items: NavigationItem[];
}

const Navigation: React.FC<NavigationProps> = ({ items }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  const toggleDropdown = (id: string) => {
    setActiveDropdown(activeDropdown === id ? null : id);
  };

  const closeMenu = () => {
    setIsOpen(false);
    setActiveDropdown(null);
  };

  return (
    <header className="sticky top-0 z-50 bg-orange-500 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-auto md:py-2 relative w-full">
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center justify-center space-x-6 lg:space-x-8 w-full text-center md:ml-0">
            {items.map((item) => (
              <div key={item.id} className="relative group">
                {item.children ? (
                  <div className="flex items-center">
                    <button
                      className="flex items-center text-white hover:text-gray-100 px-2 lg:px-3 py-2 font-medium text-sm lg:text-base transition-colors duration-200"
                      onClick={() => toggleDropdown(item.id)}
                    >
                      {item.label}
                      <ChevronDown size={14} className="ml-1" />
                    </button>

                    {/* Desktop Dropdown */}
                    <div className="absolute left-0 mt-2 w-56 lg:w-64 bg-white rounded-md shadow-lg py-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible top-full border-b-2 border-orange-500 transition-all duration-300 z-50">
                      {item.children.map((child) => (
                        <Link
                          key={child.id}
                          to={child.href}
                          className="block px-4 py-3 text-sm text-left text-gray-700 hover:bg-orange-50 hover:text-orange-500 border-b border-gray-100 last:border-b-0 transition-colors duration-200 whitespace-nowrap"
                          onClick={closeMenu}
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <Link
                    to={item.href}
                    className="text-white hover:text-gray-100 px-2 lg:px-3 py-2 font-medium text-sm lg:text-base transition-colors duration-200"
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}

            <Link
              to="/donate"
              className="bg-white text-orange-500 hover:bg-gray-100 px-4 lg:px-6 py-2 rounded-md font-medium text-sm lg:text-base transition duration-300 whitespace-nowrap"
            >
              Donate Now
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden ml-auto">
            <button
              type="button"
              className="text-white hover:text-gray-100 p-2 rounded-md transition-colors duration-200"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className={`md:hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
          <div className="px-4 pt-2 pb-4 space-y-2 bg-orange-500 border-t border-orange-400">
            {items.map((item) => (
              <div key={item.id}>
                {item.children ? (
                  <div>
                    <button
                      className="flex items-center justify-between w-full text-white hover:text-gray-100 hover:bg-orange-600 px-4 py-3 rounded-md font-medium text-base transition-colors duration-200"
                      onClick={() => toggleDropdown(item.id)}
                    >
                      {item.label}
                      <ChevronDown
                        size={18}
                        className={`ml-1 transition-transform duration-200 ${
                          activeDropdown === item.id ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {/* Mobile Dropdown */}
                    <div className={`transition-all duration-300 ease-in-out ${
                      activeDropdown === item.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 overflow-hidden'
                    }`}>
                      <div className="ml-4 mt-2 space-y-1 bg-white rounded-md shadow-inner">
                        {item.children.map((child) => (
                          <Link
                            key={child.id}
                            to={child.href}
                            className="block px-4 py-3 text-base text-left text-gray-700 hover:bg-orange-50 hover:text-orange-500 border-b border-gray-100 last:border-b-0 transition-colors duration-200 first:rounded-t-md last:rounded-b-md"
                            onClick={closeMenu}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <Link
                    to={item.href}
                    className="block px-4 py-3 rounded-md text-base font-medium text-white hover:text-gray-100 hover:bg-orange-600 transition-colors duration-200"
                    onClick={closeMenu}
                  >
                    {item.label}
                  </Link>
                )}
              </div>
            ))}
            
            {/* Mobile Donate Button */}
            <div className="pt-4 border-t border-orange-400 mt-4">
              <Link
                to="/donate"
                className="block w-full text-center bg-white text-orange-500 hover:bg-gray-100 px-6 py-3 rounded-md font-medium text-base transition duration-300"
                onClick={closeMenu}
              >
                Donate Now
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navigation;
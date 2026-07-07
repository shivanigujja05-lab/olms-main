import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { FileText, Menu, X } from 'lucide-react';
import { getCurrentUser } from '../../services/auth';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  const authUser = getCurrentUser();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header
      style={{ fontFamily: 'Inter, sans-serif' }}
      className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-100 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-1 flex justify-start">
            <Link to="/" className="flex items-center gap-2 group">
              <div
                className="w-8 h-8 rounded-xl flex items-center justify-center shadow-sm"
                style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)' }}
              >
                <FileText className="w-4 h-4 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">
                Offer <span style={{ color: '#2563EB' }}>Letter</span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6">
            <Link
              to="/templates"
              className={`text-sm font-semibold transition-colors ${
                isActive('/templates') ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Browse Templates
            </Link>
            <Link
              to="/help"
              className={`text-sm font-semibold transition-colors ${
                isActive('/help') ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Help Center
            </Link>
          </nav>

          {/* Desktop Action Buttons */}
          <div className="hidden md:flex md:flex-1 md:items-center md:justify-end md:gap-4">
            {authUser && (
              <Link
                to="/account"
                className={`inline-flex items-center justify-center px-4 py-2 rounded-xl text-sm font-semibold transition-all border border-gray-200 shadow-sm ${
                  isActive('/account')
                    ? 'bg-blue-50 text-blue-600 border-blue-200'
                    : 'bg-white text-gray-700 hover:border-blue-400 hover:text-blue-600'
                }`}
              >
                Account
              </Link>
            )}
          </div>

          {/* Mobile Menu Icon */}
          <div className="flex md:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-gray-500 hover:text-gray-900 hover:bg-gray-100 transition-colors focus:outline-none"
              aria-expanded={mobileMenuOpen}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Dropdown Menu Panel */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-100 bg-white px-4 py-4 space-y-3 shadow-lg">
          <Link
            to="/templates"
            onClick={() => setMobileMenuOpen(false)}
            className={`block text-sm font-semibold py-2 px-3 rounded-lg transition-colors ${
              isActive('/templates') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50 hover:text-blue-600'
            }`}
          >
            Browse Templates
          </Link>
          <Link
            to="/help"
            onClick={() => setMobileMenuOpen(false)}
            className={`block text-sm font-semibold py-2 px-3 rounded-lg transition-colors ${
              isActive('/help') ? 'bg-blue-50 text-blue-600' : 'text-gray-600 hover:bg-gray-50 hover:text-blue-600'
            }`}
          >
            Help Center
          </Link>
          {authUser && (
            <div className="pt-2 border-t border-gray-100">
              <Link
                to="/account"
                onClick={() => setMobileMenuOpen(false)}
                className={`block text-center text-sm font-semibold py-2.5 px-3 rounded-xl border border-gray-200 transition-all ${
                  isActive('/account')
                    ? 'bg-blue-50 text-blue-600 border-blue-200'
                    : 'bg-white text-gray-700 hover:border-blue-400 hover:text-blue-600'
                }`}
              >
                Account
              </Link>
            </div>
          )}
        </div>
      )}
    </header>
  );
}
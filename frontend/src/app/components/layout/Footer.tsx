import { Link } from 'react-router';
import { FileText } from 'lucide-react';

export function Footer() {
  return (
    <footer style={{ fontFamily: 'Inter, sans-serif', backgroundColor: '#F8FAFC' }} className="border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #2563EB, #7C3AED)' }}>
                <FileText className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-bold text-gray-900">
                Offer<span style={{ color: '#2563EB' }}>Letter</span>
              </span>
            </div>
            <p className="text-sm text-gray-500 leading-relaxed">
              Professional offer letters, created in minutes. Built for HR teams, recruiters, and growing businesses.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-sm font-semibold text-gray-900 mb-3">Product</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/templates" className="text-sm text-gray-500 hover:text-blue-600 transition-colors">
                  Templates
                </Link>
              </li>
            </ul>
          </div>

        </div>

        <div className="mt-10 pt-6 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-gray-400">© 2026 OfferLetter. All rights reserved.</p>
          <p className="text-xs text-gray-400">Made for HR teams everywhere ❤️</p>
        </div>
      </div>
    </footer>
  );
}

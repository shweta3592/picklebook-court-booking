import { useState, useRef, useEffect } from 'react';
import { useAuth } from '../AuthContext';

export const UserProfile = () => {
  const { user, logOut } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogOut = async () => {
    try {
      await logOut();
      setIsOpen(false);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  if (!user) return null;

  return (
    <div className="relative" ref={dropdownRef}>
      {/* Profile Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center space-x-3 p-2 rounded-xl hover:bg-white/10 transition-all group"
      >
        <img
          src={user.photoURL || 'https://via.placeholder.com/40'}
          alt={user.displayName || 'User'}
          className="w-10 h-10 rounded-full border-2 border-sky-400 group-hover:border-sky-300 transition-colors"
        />
        <div className="hidden lg:block text-left">
          <div className="text-white font-medium text-sm">{user.displayName}</div>
          <div className="text-white/70 text-xs">Premium Member</div>
        </div>
        <svg
          className={`w-4 h-4 text-white/70 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full right-0 mt-2 w-72 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl overflow-hidden z-50">
          {/* User Info */}
          <div className="p-4 border-b border-white/10">
            <div className="flex items-center space-x-3">
              <img
                src={user.photoURL || 'https://via.placeholder.com/48'}
                alt={user.displayName || 'User'}
                className="w-12 h-12 rounded-full"
              />
              <div>
                <div className="text-white font-semibold">{user.displayName}</div>
                <div className="text-white/70 text-sm">{user.email}</div>
                <div className="text-sky-400 text-xs font-medium">Premium Member</div>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="p-2">
            <button className="w-full text-left px-4 py-3 text-white hover:bg-white/10 rounded-xl transition-all flex items-center space-x-3">
              <span className="text-xl">👤</span>
              <div>
                <div className="font-medium">My Profile</div>
                <div className="text-white/70 text-sm">Account settings</div>
              </div>
            </button>

            <button className="w-full text-left px-4 py-3 text-white hover:bg-white/10 rounded-xl transition-all flex items-center space-x-3">
              <span className="text-xl">📅</span>
              <div>
                <div className="font-medium">My Bookings</div>
                <div className="text-white/70 text-sm">View reservations</div>
              </div>
            </button>

            <button className="w-full text-left px-4 py-3 text-white hover:bg-white/10 rounded-xl transition-all flex items-center space-x-3">
              <span className="text-xl">⭐</span>
              <div>
                <div className="font-medium">Favorites</div>
                <div className="text-white/70 text-sm">Saved courts</div>
              </div>
            </button>

            <button className="w-full text-left px-4 py-3 text-white hover:bg-white/10 rounded-xl transition-all flex items-center space-x-3">
              <span className="text-xl">💳</span>
              <div>
                <div className="font-medium">Billing</div>
                <div className="text-white/70 text-sm">Payment methods</div>
              </div>
            </button>

            <hr className="border-white/10 my-2" />

            <button className="w-full text-left px-4 py-3 text-white hover:bg-white/10 rounded-xl transition-all flex items-center space-x-3">
              <span className="text-xl">⚙️</span>
              <div>
                <div className="font-medium">Settings</div>
                <div className="text-white/70 text-sm">Preferences</div>
              </div>
            </button>

            <button className="w-full text-left px-4 py-3 text-white hover:bg-white/10 rounded-xl transition-all flex items-center space-x-3">
              <span className="text-xl">❓</span>
              <div>
                <div className="font-medium">Help & Support</div>
                <div className="text-white/70 text-sm">Get assistance</div>
              </div>
            </button>

            <hr className="border-white/10 my-2" />

            <button
              onClick={handleLogOut}
              className="w-full text-left px-4 py-3 text-red-400 hover:bg-red-500/10 rounded-xl transition-all flex items-center space-x-3"
            >
              <span className="text-xl">🚪</span>
              <div>
                <div className="font-medium">Sign Out</div>
                <div className="text-red-300/70 text-sm">Log out of your account</div>
              </div>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
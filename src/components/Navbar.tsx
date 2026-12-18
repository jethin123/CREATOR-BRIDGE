import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../api';
import type { NotificationItem } from '../types';
import {
  Bell,
  Sparkles,
  Building2,
  LogOut,
  User as UserIcon,
  Menu,
  X,
  ShieldAlert,
  ChevronDown,
  Briefcase,
  Layers,
  CheckCheck,
} from 'lucide-react';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string, extra?: any) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentView, onNavigate }) => {
  const {
    user,
    logout,
    setShowAuthModal,
    setAuthModalMode,
    setInitialRole,
    setShowTermsModal,
    login,
  } = useAuth();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);

  const [notifications, setNotifications] = useState<NotificationItem[]>([]);
  const [unreadCount, setUnreadCount] = useState<number>(0);

  // Poll / fetch notifications if user logged in
  const fetchNotifications = async () => {
    if (!user) return;
    try {
      const res = await api.getNotifications();
      setNotifications(res.notifications);
      setUnreadCount(res.unreadCount);
    } catch (err) {
      // ignore
    }
  };

  useEffect(() => {
    fetchNotifications();
    const interval = setInterval(fetchNotifications, 12000);
    return () => clearInterval(interval);
  }, [user]);

  const handleMarkAllRead = async () => {
    try {
      await api.markAllNotificationsRead();
      setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
      setUnreadCount(0);
    } catch (err) {
      // ignore
    }
  };

  const handleNotificationClick = async (notif: NotificationItem) => {
    if (!notif.read) {
      try {
        await api.markNotificationRead(notif.id);
        setNotifications((prev) =>
          prev.map((n) => (n.id === notif.id ? { ...n, read: true } : n))
        );
        setUnreadCount((c) => Math.max(0, c - 1));
      } catch (err) {
        // ignore
      }
    }
    setNotifDropdownOpen(false);
    if (notif.link) {
      if (notif.link.includes('projects')) onNavigate('projects');
      else if (notif.link.includes('invitations')) onNavigate('invitations');
      else if (notif.link.includes('reviews')) onNavigate('dashboard');
    }
  };

  return (
    <>
      {/* Terms Warning Banner if logged in and terms not yet accepted */}
      {user && !user.termsAccepted && (
        <div className="bg-amber-500 text-slate-950 px-4 py-2 text-xs font-semibold flex items-center justify-between shadow-xs">
          <div className="flex items-center gap-2 max-w-5xl mx-auto w-full">
            <ShieldAlert className="w-4 h-4 shrink-0 text-slate-950" />
            <span>
              Action Required: Please review and accept the{' '}
              {user.role === 'creator' ? 'Creator Terms & Conditions' : 'Agency Guidelines'} to enable full marketplace contracts.
            </span>
            <button
              onClick={() => setShowTermsModal(true)}
              className="ml-auto underline hover:text-black font-bold cursor-pointer"
            >
              Review Now &rarr;
            </button>
          </div>
        </div>
      )}

      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-200 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo & Tagline */}
          <div className="flex items-center gap-8">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2.5 text-left group cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white shadow-sm shadow-blue-500/20 group-hover:scale-105 transition-transform">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <div className="font-extrabold text-base tracking-tight text-slate-900 flex items-center gap-1.5 leading-none">
                  <span>CreatorBridge</span>
                  <span className="text-blue-600">AI</span>
                </div>
                <div className="text-[10px] font-medium text-slate-500 tracking-wider uppercase mt-0.5">
                  Discover · Connect · Create
                </div>
              </div>
            </button>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1 text-sm font-medium text-slate-600">
              <button
                onClick={() => onNavigate('discover')}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  currentView === 'discover'
                    ? 'text-blue-600 bg-blue-50/60 font-semibold'
                    : 'hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Discover Creators
              </button>
              <button
                onClick={() => onNavigate('how-it-works')}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  currentView === 'how-it-works'
                    ? 'text-blue-600 bg-blue-50/60 font-semibold'
                    : 'hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                How It Works
              </button>
              <button
                onClick={() => onNavigate('pricing')}
                className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                  currentView === 'pricing'
                    ? 'text-blue-600 bg-blue-50/60 font-semibold'
                    : 'hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                Pricing & Pro
              </button>

              {user && (
                <>
                  <button
                    onClick={() => onNavigate('dashboard')}
                    className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                      currentView === 'dashboard'
                        ? 'text-blue-600 bg-blue-50/60 font-semibold'
                        : 'hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    Dashboard
                  </button>
                  <button
                    onClick={() => onNavigate('invitations')}
                    className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                      currentView === 'invitations'
                        ? 'text-blue-600 bg-blue-50/60 font-semibold'
                        : 'hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    Invitations & Briefs
                  </button>
                  <button
                    onClick={() => onNavigate('projects')}
                    className={`px-3 py-1.5 rounded-lg transition-colors cursor-pointer ${
                      currentView === 'projects'
                        ? 'text-blue-600 bg-blue-50/60 font-semibold'
                        : 'hover:text-slate-900 hover:bg-slate-50'
                    }`}
                  >
                    Active Projects
                  </button>
                </>
              )}
            </nav>
          </div>

          {/* Right Area */}
          <div className="flex items-center gap-3">
            {user ? (
              <div className="flex items-center gap-2 sm:gap-3">
                {/* Role Indicator Text */}
                <span className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                  {user.role === 'brand' ? (
                    <>
                      <Building2 className="w-3.5 h-3.5 text-blue-600" />
                      Brand / Agency
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-3.5 h-3.5 text-violet-600" />
                      AI Creator
                    </>
                  )}
                </span>

                {/* Notifications Popover */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setNotifDropdownOpen(!notifDropdownOpen);
                      setUserDropdownOpen(false);
                    }}
                    className="p-2 text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg relative cursor-pointer transition-colors"
                    aria-label="View notifications"
                  >
                    <Bell className="w-5 h-5" />
                    {unreadCount > 0 && (
                      <span className="absolute top-1.5 right-1.5 w-4 h-4 bg-rose-600 text-white rounded-full text-[10px] font-bold flex items-center justify-center leading-none">
                        {unreadCount > 9 ? '9+' : unreadCount}
                      </span>
                    )}
                  </button>

                  {notifDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-80 sm:w-96 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50 animate-fade-in">
                      <div className="px-4 py-2 border-b border-slate-100 flex items-center justify-between">
                        <div className="font-bold text-xs text-slate-900 uppercase tracking-wider">Notifications</div>
                        {unreadCount > 0 && (
                          <button
                            onClick={handleMarkAllRead}
                            className="text-xs text-blue-600 hover:text-blue-800 font-medium flex items-center gap-1 cursor-pointer"
                          >
                            <CheckCheck className="w-3.5 h-3.5" />
                            Mark all read
                          </button>
                        )}
                      </div>

                      <div className="max-h-72 overflow-y-auto divide-y divide-slate-100">
                        {notifications.length === 0 ? (
                          <div className="p-6 text-center text-xs text-slate-500">
                            No notifications yet. You will receive updates on campaigns, proposals, and deliverables here.
                          </div>
                        ) : (
                          notifications.map((n) => (
                            <button
                              key={n.id}
                              onClick={() => handleNotificationClick(n)}
                              className={`w-full text-left p-3 text-xs hover:bg-slate-50 transition-colors cursor-pointer flex items-start gap-2.5 ${
                                !n.read ? 'bg-blue-50/40' : ''
                              }`}
                            >
                              <div
                                className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                                  !n.read ? 'bg-blue-600' : 'bg-transparent'
                                }`}
                              />
                              <div className="flex-1">
                                <div className="font-semibold text-slate-900">{n.title}</div>
                                <div className="text-slate-600 line-clamp-2 mt-0.5">{n.message}</div>
                                <div className="text-[10px] text-slate-400 mt-1">
                                  {new Date(n.createdAt).toLocaleDateString()} ·{' '}
                                  {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </div>
                              </div>
                            </button>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>

                {/* User Dropdown */}
                <div className="relative">
                  <button
                    onClick={() => {
                      setUserDropdownOpen(!userDropdownOpen);
                      setNotifDropdownOpen(false);
                    }}
                    className="flex items-center gap-2 p-1 pl-1.5 pr-2 rounded-full hover:bg-slate-100 transition-colors border border-slate-200/80 cursor-pointer"
                  >
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="w-7 h-7 rounded-full object-cover border border-slate-200"
                    />
                    <span className="text-xs font-semibold text-slate-800 max-w-[100px] truncate hidden sm:inline">
                      {user.name}
                    </span>
                    <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
                  </button>

                  {userDropdownOpen && (
                    <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-xl border border-slate-200 py-2 z-50 animate-fade-in">
                      <div className="px-4 py-2.5 border-b border-slate-100">
                        <div className="font-bold text-sm text-slate-900 truncate">{user.name}</div>
                        <div className="text-xs text-slate-500 truncate">{user.email}</div>
                        <div className="text-[11px] font-semibold text-blue-600 mt-1 uppercase tracking-wider">
                          {user.role === 'brand' ? 'Agency / Brand Account' : 'AI Creator Account'}
                        </div>
                      </div>

                      <div className="p-1 space-y-0.5">
                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            onNavigate('dashboard');
                          }}
                          className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 rounded-lg flex items-center gap-2 cursor-pointer"
                        >
                          <Briefcase className="w-4 h-4 text-slate-400" />
                          Dashboard & Analytics
                        </button>

                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            onNavigate('invitations');
                          }}
                          className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 rounded-lg flex items-center gap-2 cursor-pointer"
                        >
                          <Layers className="w-4 h-4 text-slate-400" />
                          Campaign Invitations
                        </button>

                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            onNavigate('projects');
                          }}
                          className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 rounded-lg flex items-center gap-2 cursor-pointer"
                        >
                          <UserIcon className="w-4 h-4 text-slate-400" />
                          Active Projects Workspace
                        </button>

                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            onNavigate('onboarding');
                          }}
                          className="w-full text-left px-3 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-900 rounded-lg flex items-center gap-2 cursor-pointer"
                        >
                          <Sparkles className="w-4 h-4 text-blue-500" />
                          Edit Profile & Onboarding Wizard
                        </button>
                      </div>

                      <div className="border-t border-slate-100 my-1 pt-1 px-1">
                        <div className="px-3 py-1 text-[10px] font-bold uppercase text-slate-400 tracking-wider">
                          Switch Role (Demo Accounts)
                        </div>
                        <button
                          onClick={async () => {
                            setUserDropdownOpen(false);
                            await login('brand@pulsebrands.com', 'Password123!');
                            onNavigate('dashboard');
                          }}
                          className="w-full text-left px-3 py-1.5 text-xs text-slate-600 hover:bg-blue-50 hover:text-blue-700 rounded-lg flex items-center gap-2 cursor-pointer"
                        >
                          <Building2 className="w-3.5 h-3.5 text-blue-600" />
                          Switch to Brand (Sarah)
                        </button>
                        <button
                          onClick={async () => {
                            setUserDropdownOpen(false);
                            await login('elena@rostova.ai', 'Password123!');
                            onNavigate('dashboard');
                          }}
                          className="w-full text-left px-3 py-1.5 text-xs text-slate-600 hover:bg-violet-50 hover:text-violet-700 rounded-lg flex items-center gap-2 cursor-pointer"
                        >
                          <Sparkles className="w-3.5 h-3.5 text-violet-600" />
                          Switch to Creator (Elena)
                        </button>
                      </div>

                      <div className="border-t border-slate-100 my-1 pt-1 px-1">
                        <button
                          onClick={() => {
                            setUserDropdownOpen(false);
                            logout();
                            onNavigate('home');
                          }}
                          className="w-full text-left px-3 py-2 text-xs font-medium text-rose-600 hover:bg-rose-50 rounded-lg flex items-center gap-2 cursor-pointer"
                        >
                          <LogOut className="w-4 h-4" />
                          Sign Out
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 sm:gap-3">
                <button
                  onClick={() => {
                    setAuthModalMode('login');
                    setShowAuthModal(true);
                  }}
                  className="px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors cursor-pointer"
                >
                  Sign In
                </button>

                <button
                  onClick={() => {
                    setInitialRole('creator');
                    setAuthModalMode('register');
                    setShowAuthModal(true);
                  }}
                  className="hidden sm:inline-flex px-3.5 py-2 text-xs font-semibold text-slate-800 bg-white border border-slate-300 hover:border-slate-400 rounded-lg shadow-2xs transition-all cursor-pointer"
                >
                  Join as Creator
                </button>

                <button
                  onClick={() => {
                    setInitialRole('brand');
                    setAuthModalMode('register');
                    setShowAuthModal(true);
                  }}
                  className="px-4 py-2 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-sm shadow-blue-600/20 transition-all cursor-pointer"
                >
                  Get Started as Brand
                </button>
              </div>
            )}

            {/* Mobile Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-slate-200 bg-white px-4 pt-3 pb-6 space-y-3 animate-fade-in shadow-lg">
            <nav className="space-y-1">
              <button
                onClick={() => {
                  onNavigate('discover');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
              >
                Discover Creators
              </button>
              <button
                onClick={() => {
                  onNavigate('how-it-works');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
              >
                How It Works
              </button>
              <button
                onClick={() => {
                  onNavigate('pricing');
                  setMobileMenuOpen(false);
                }}
                className="w-full text-left px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
              >
                Pricing & Pro
              </button>

              {user && (
                <>
                  <button
                    onClick={() => {
                      onNavigate('dashboard');
                      setMobileMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 text-sm font-semibold text-blue-600 bg-blue-50/50 rounded-lg"
                  >
                    My Dashboard
                  </button>
                  <button
                    onClick={() => {
                      onNavigate('invitations');
                      setMobileMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
                  >
                    Campaign Invitations
                  </button>
                  <button
                    onClick={() => {
                      onNavigate('projects');
                      setMobileMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 rounded-lg"
                  >
                    Projects Workspace
                  </button>
                </>
              )}
            </nav>

            {!user && (
              <div className="pt-2 border-t border-slate-100 flex flex-col gap-2">
                <button
                  onClick={() => {
                    setInitialRole('brand');
                    setAuthModalMode('register');
                    setShowAuthModal(true);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2.5 text-center text-xs font-semibold text-white bg-blue-600 rounded-lg"
                >
                  Get Started as a Brand
                </button>
                <button
                  onClick={() => {
                    setInitialRole('creator');
                    setAuthModalMode('register');
                    setShowAuthModal(true);
                    setMobileMenuOpen(false);
                  }}
                  className="w-full py-2.5 text-center text-xs font-semibold text-slate-800 bg-slate-100 rounded-lg"
                >
                  Join as a Creator
                </button>
              </div>
            )}
          </div>
        )}
      </header>
    </>
  );
};

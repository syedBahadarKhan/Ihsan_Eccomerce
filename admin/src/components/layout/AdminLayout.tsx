import React, { ReactNode, useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard,
  Package,
  Layers,
  Store,
  ShoppingCart,
  Users,
  CreditCard,
  Truck,
  Settings,
  LogOut,
  Menu,
  X,
  Bell,
  Search,
  ChevronRight,
  ExternalLink,
  ClipboardList,
} from 'lucide-react';
import { adminService } from '../../services/adminService';
import { AdminUser } from '../../types';
import { AdminPageHeader } from './AdminPageHeader';

interface AdminLayoutProps {
  children: ReactNode;
  title?: string;
  subtitle?: string;
  actions?: ReactNode;
  breadcrumbs?: Array<{ label: string; href?: string }>;
}

export function AdminLayout({
  children,
  title,
  subtitle,
  actions,
  breadcrumbs,
}: AdminLayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('techverse_admin_user');
    if (storedUser) {
      try {
        setCurrentUser(JSON.parse(storedUser));
      } catch (_e) {
        // Fallback
      }
    } else {
      adminService
        .getCurrentAdmin()
        .then((u) => {
          setCurrentUser(u);
          localStorage.setItem('techverse_admin_user', JSON.stringify(u));
        })
        .catch(() => {
          if (location.pathname !== '/login') {
            navigate('/login');
          }
        });
    }
  }, [location.pathname, navigate]);

  const handleLogout = async () => {
    try {
      await adminService.logout();
    } finally {
      navigate('/login');
    }
  };

  const navItems = [
    { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { label: 'Products', path: '/products', icon: Package },
    { label: 'Categories', path: '/categories', icon: Layers },
    { label: 'Suppliers (Shops)', path: '/suppliers', icon: Store },
    { label: 'Orders & Fulfillment', path: '/orders', icon: ShoppingCart },
    { label: 'Product Requests', path: '/product-requests', icon: ClipboardList },
    { label: 'Customers', path: '/customers', icon: Users },
    { label: 'Payments', path: '/payments', icon: CreditCard },
    { label: 'Shipping (Riyadh/Dammam)', path: '/shipping', icon: Truck },
    { label: 'Store Settings', path: '/settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-[#FAFAFA] text-brand-black overflow-hidden font-sans">
      
      {/* 1. Desktop Sidebar */}
      <aside
        className={`hidden md:flex flex-col bg-white border-r border-brand-gray-200 transition-all duration-300 z-30 select-none ${
          collapsed ? 'w-20' : 'w-64'
        }`}
      >
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-4 border-b border-brand-gray-200">
          <Link to="/dashboard" className="flex items-center gap-3 overflow-hidden">
            <div className="w-9 h-9 rounded-xl bg-brand-red flex items-center justify-center text-white font-black text-lg shadow-subtle flex-shrink-0 transition-transform hover:scale-105">
              T
            </div>
            {!collapsed && (
              <div className="flex flex-col">
                <span className="font-extrabold text-base tracking-tight text-brand-black leading-tight">
                  TECH<span className="text-brand-red">VERSE</span>
                </span>
                <span className="text-[9px] text-brand-gray-500 font-extrabold uppercase tracking-wider">
                  Admin System
                </span>
              </div>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setCollapsed(!collapsed)}
            aria-label="Toggle Sidebar"
            className="p-1.5 rounded-lg text-brand-gray-400 hover:text-brand-black hover:bg-brand-gray-100 transition-colors"
          >
            <Menu className="w-4 h-4" />
          </button>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5 no-scrollbar">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname.startsWith(item.path);

            return (
              <Link
                key={item.path}
                to={item.path}
                title={collapsed ? item.label : undefined}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all duration-200 ${
                  isActive
                    ? 'bg-brand-red text-white shadow-card font-extrabold'
                    : 'text-brand-gray-600 hover:text-brand-black hover:bg-brand-gray-100'
                }`}
              >
                <Icon
                  className={`w-4 h-4 flex-shrink-0 ${
                    isActive ? 'text-white' : 'text-brand-gray-400 group-hover:text-brand-black'
                  }`}
                />
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        {/* Dropshipping Operations Badge */}
        {!collapsed && (
          <div className="p-3 mx-3 mb-3 rounded-2xl bg-brand-gray-50 border border-brand-gray-200/80 text-[11px] text-brand-gray-600 space-y-1">
            <div className="font-extrabold text-brand-black flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Saudi Dropship Hub
            </div>
            <p className="text-[10px] text-brand-gray-500 leading-tight">
              Physical shops active in Riyadh & Dammam.
            </p>
          </div>
        )}

        {/* User Card & Logout */}
        <div className="p-3 border-t border-brand-gray-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="w-8 h-8 rounded-full bg-brand-gray-200 border border-brand-gray-300 flex items-center justify-center font-bold text-xs text-brand-black overflow-hidden flex-shrink-0">
              {currentUser?.avatar ? (
                <img
                  src={currentUser.avatar}
                  alt={currentUser.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                'FA'
              )}
            </div>
            {!collapsed && (
              <div className="flex flex-col truncate">
                <span className="text-xs font-bold text-brand-black truncate">
                  {currentUser?.name || 'Faisal Al-Otaibi'}
                </span>
                <span className="text-[10px] font-semibold text-brand-gray-400 uppercase tracking-wide truncate">
                  {currentUser?.role || 'superadmin'}
                </span>
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={handleLogout}
            title="Log Out"
            className="p-1.5 text-brand-gray-400 hover:text-brand-red hover:bg-red-50 rounded-lg transition-colors flex-shrink-0"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </aside>

      {/* 2. Main Content Viewport */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        
        {/* Top Navbar */}
        <header className="h-16 bg-white border-b border-brand-gray-200 flex items-center justify-between px-4 sm:px-6 z-20">
          
          {/* Mobile Toggle & Brand Indicator */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              className="md:hidden p-2 text-brand-gray-600 hover:text-brand-black hover:bg-brand-gray-100 rounded-lg"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Quick Context Pill */}
            <div className="hidden sm:flex items-center gap-2 text-xs font-semibold text-brand-gray-500 bg-brand-gray-50 px-3 py-1.5 rounded-xl border border-brand-gray-200">
              <span className="w-2 h-2 rounded-full bg-brand-red" />
              <span>TechVerse Central Administration</span>
              <span className="text-brand-gray-300">|</span>
              <span className="text-brand-black font-bold">KSA Operations</span>
            </div>
          </div>

          {/* Right Controls */}
          <div className="flex items-center gap-3">
            <a
              href="http://localhost:3000"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-red hover:text-brand-red-hover px-3 py-1.5 rounded-xl border border-brand-red/20 bg-brand-red-light/60 hover:bg-brand-red-light transition-all shadow-subtle"
            >
              <span>View Customer Store</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <div className="h-5 w-px bg-brand-gray-200" />

            <div className="flex items-center gap-2">
              <span className="text-xs font-bold text-brand-black hidden sm:inline">
                {currentUser?.name || 'Faisal Al-Otaibi'}
              </span>
              <span className="text-[10px] bg-brand-gray-100 text-brand-gray-800 font-extrabold px-2 py-0.5 rounded-md uppercase border border-brand-gray-200">
                {currentUser?.role || 'Admin'}
              </span>
            </div>
          </div>
        </header>

        {/* Dynamic Page Header Strip with Breadcrumbs */}
        {(title || actions) && (
          <AdminPageHeader
            title={title || ''}
            subtitle={subtitle}
            actions={actions}
            breadcrumbs={breadcrumbs}
          />
        )}

        {/* Scrollable Page Body */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 space-y-6">
          {children}
        </main>
      </div>

      {/* 3. Mobile Slide-out Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 flex md:hidden">
          <div
            className="fixed inset-0 bg-brand-black/50 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
          />
          <div className="relative flex flex-col w-72 max-w-[80%] bg-white h-full z-10 p-4 shadow-2xl">
            <div className="flex items-center justify-between pb-4 border-b border-brand-gray-200">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-xl bg-brand-red flex items-center justify-center text-white font-black text-base">
                  T
                </div>
                <span className="font-extrabold text-brand-black text-base">
                  TECH<span className="text-brand-red">VERSE</span>
                </span>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-1 rounded-lg text-brand-gray-500 hover:text-brand-black"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 overflow-y-auto py-4 space-y-1">
              {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = location.pathname.startsWith(item.path);

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-xs font-bold ${
                      isActive
                        ? 'bg-brand-red text-white'
                        : 'text-brand-gray-700 hover:bg-brand-gray-100'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="pt-4 border-t border-brand-gray-200">
              <button
                type="button"
                onClick={handleLogout}
                className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold text-white bg-brand-red hover:bg-brand-red-hover"
              >
                <LogOut className="w-4 h-4" />
                <span>Log Out</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

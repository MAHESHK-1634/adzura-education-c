import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  Building2,
  CalendarCheck2,
  ExternalLink,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquare,
  PanelLeftClose,
  PanelLeftOpen,
  Settings,
  X,
} from 'lucide-react';
import adzuraLogo from '../../assets/adzura-logo.jpg';
import { useAdminData } from '../context/AdminContext';

const ADMIN_NAV_ITEMS = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  {
    to: '/admin/bookings',
    label: 'Counselling Bookings',
    icon: CalendarCheck2,
    badgeKey: 'pendingBookings',
  },
  {
    to: '/admin/enquiries',
    label: 'Contact Enquiries',
    icon: MessageSquare,
    badgeKey: 'unreadEnquiries',
  },
  { to: '/admin/colleges', label: 'Colleges Directory', icon: Building2 },
  { to: '/admin/settings', label: 'Company Settings', icon: Settings },
];

const MOBILE_BOTTOM_TABS = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/bookings', label: 'Bookings', icon: CalendarCheck2, badgeKey: 'pendingBookings' },
  { to: '/admin/enquiries', label: 'Inbox', icon: MessageSquare, badgeKey: 'unreadEnquiries' },
  { to: '/admin/colleges', label: 'Colleges', icon: Building2 },
];

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { adminUser, logoutAdmin, bookings, enquiries } = useAdminData();
  const location = useLocation();

  useEffect(() => {
    if (!sidebarOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSidebarOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [sidebarOpen]);

  const badges = {
    pendingBookings: bookings.filter((b) => b.status === 'Pending').length,
    unreadEnquiries: enquiries.filter((e) => e.status === 'Unread').length,
  };

  const activeNav = ADMIN_NAV_ITEMS.find((item) =>
    item.end ? location.pathname === item.to : location.pathname.startsWith(item.to)
  );

  const SidebarContent = ({ collapsed = false, isMobileDrawer = false, onNavigate }) => (
    <div className="flex h-full flex-col bg-[#0F1F3D] text-white select-none">
      {/* Brand Header + Close / Collapse Control */}
      <div
        className={`flex items-center border-b border-white/10 px-4 py-4 ${
          collapsed ? 'justify-center' : 'justify-between gap-3'
        }`}
      >
        <Link
          to="/admin"
          onClick={onNavigate}
          className={`flex items-center gap-3 min-w-0 ${collapsed ? 'justify-center' : ''}`}
          title="Adzura Admin Dashboard"
        >
          <span className="inline-flex shrink-0 items-center justify-center rounded-xl bg-white p-1 shadow-xs">
            <img
              src={adzuraLogo}
              alt="Adzura Educational Service logo"
              className="h-8 w-10 object-contain"
            />
          </span>
          {!collapsed && (
            <div className="min-w-0 leading-none">
              <span className="block font-heading text-base font-extrabold text-white truncate">
                Adzura
              </span>
              <span className="mt-0.5 block text-[10px] font-bold uppercase tracking-[0.14em] text-[#F5B942]">
                Admin Portal
              </span>
            </div>
          )}
        </Link>

        {isMobileDrawer ? (
          <button
            type="button"
            onClick={onNavigate}
            aria-label="Close admin sidebar"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        ) : (
          !collapsed && (
            <button
              type="button"
              onClick={() => setSidebarCollapsed(true)}
              aria-label="Collapse sidebar"
              title="Collapse sidebar"
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-white/80 hover:bg-white/12 hover:text-white transition-colors cursor-pointer"
            >
              <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
            </button>
          )
        )}
      </div>

      {/* Expand button when Desktop Sidebar is Collapsed */}
      {!isMobileDrawer && collapsed && (
        <div className="flex justify-center pt-3">
          <button
            type="button"
            onClick={() => setSidebarCollapsed(false)}
            aria-label="Expand sidebar"
            title="Expand sidebar"
            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#F5B942] hover:bg-white/12 transition-colors cursor-pointer"
          >
            <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Navigation Links (Taller, Spacious Rows — Eliminating Empty Dead Space) */}
      <nav
        className="flex-1 overflow-y-auto px-3 py-5 flex flex-col justify-between gap-6"
        aria-label="Admin Navigation"
      >
        <div className="space-y-2">
          {!collapsed && (
            <p className="px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-footer-text/70">
              Management
            </p>
          )}
          <div className="space-y-2">
            {ADMIN_NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const badgeCount = item.badgeKey ? badges[item.badgeKey] : 0;

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={onNavigate}
                  title={collapsed ? item.label : undefined}
                  className={({ isActive }) =>
                    `group relative flex min-h-[52px] items-center rounded-2xl transition-all ${
                      collapsed ? 'justify-center px-2 py-3' : 'justify-between gap-3 px-3.5 py-3'
                    } ${
                      isActive
                        ? 'bg-teal text-white font-semibold shadow-sm'
                        : 'text-footer-text hover:bg-white/8 hover:text-white'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span className="flex items-center gap-3 min-w-0">
                        <span
                          className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors ${
                            isActive
                              ? 'bg-white/18 text-white'
                              : 'bg-white/6 text-[#F5B942] group-hover:bg-white/12'
                          }`}
                        >
                          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
                        </span>
                        {!collapsed && (
                          <span className="truncate text-[14px] tracking-tight">
                            {item.label}
                          </span>
                        )}
                      </span>

                      {!collapsed && badgeCount > 0 && (
                        <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#F5B942] px-1.5 text-[11px] font-extrabold text-[#0F1F3D] tabular-nums">
                          {badgeCount}
                        </span>
                      )}

                      {collapsed && badgeCount > 0 && (
                        <span className="absolute top-1.5 right-1.5 h-2.5 w-2.5 rounded-full bg-[#F5B942] ring-2 ring-[#0F1F3D]" />
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>
        </div>

        {/* Compact Action Queue Summary inside Expanded Sidebar */}
        {!collapsed && (
          <div className="rounded-2xl border border-white/10 bg-white/5 p-3.5 space-y-2.5">
            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#F5B942]">
              Active Queue
            </p>
            <div className="grid grid-cols-2 gap-2 text-center tabular-nums">
              <Link
                to="/admin/bookings"
                onClick={onNavigate}
                className="rounded-xl bg-[#09152B]/70 px-2.5 py-2 hover:bg-teal/25 transition-colors"
              >
                <span className="block font-heading text-lg font-extrabold text-white">
                  {badges.pendingBookings}
                </span>
                <span className="block text-[10px] text-footer-text">Pending Calls</span>
              </Link>
              <Link
                to="/admin/enquiries"
                onClick={onNavigate}
                className="rounded-xl bg-[#09152B]/70 px-2.5 py-2 hover:bg-teal/25 transition-colors"
              >
                <span className="block font-heading text-lg font-extrabold text-white">
                  {badges.unreadEnquiries}
                </span>
                <span className="block text-[10px] text-footer-text">Unread Inbox</span>
              </Link>
            </div>
          </div>
        )}
      </nav>

      {/* Bottom Counsellor Session Footer */}
      <div className="border-t border-white/10 p-3.5 space-y-3 bg-[#09152B]/65">
        <div className={`flex items-center gap-3 min-w-0 ${collapsed ? 'justify-center' : ''}`}>
          <div
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5B942] font-heading text-sm font-extrabold text-[#0F1F3D]"
            title={adminUser.name}
          >
            V
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="text-xs font-bold text-white truncate">{adminUser.name}</p>
              <p className="text-[11px] text-footer-text truncate">{adminUser.role}</p>
            </div>
          )}
        </div>

        {!collapsed ? (
          <div className="grid grid-cols-2 gap-2">
            <Link
              to="/"
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-2.5 py-2 text-xs font-semibold text-white hover:bg-white/12 transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5 text-[#F5B942]" aria-hidden="true" />
              <span>Live Site</span>
            </Link>
            <button
              type="button"
              onClick={logoutAdmin}
              className="inline-flex min-h-[40px] items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white/5 px-2.5 py-2 text-xs font-semibold text-white hover:bg-red-500/20 hover:border-red-400/40 transition-colors cursor-pointer"
            >
              <LogOut className="h-3.5 w-3.5 text-[#F5B942]" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={logoutAdmin}
            aria-label="Sign out"
            title="Sign Out"
            className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-[#F5B942] hover:bg-red-500/20 transition-colors cursor-pointer"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div className="min-h-screen w-full overflow-x-clip bg-soft text-navy flex">
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 border-r border-border transition-all duration-200 ${
          sidebarCollapsed ? 'w-[80px]' : 'w-[272px]'
        }`}
      >
        <div className="sticky top-0 h-screen">
          <SidebarContent collapsed={sidebarCollapsed} onNavigate={() => {}} />
        </div>
      </aside>

      {/* Mobile Slide-Over Sidebar */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Admin Navigation Drawer"
        >
          <div
            className="fixed inset-0 bg-navy/60 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
            aria-hidden="true"
          />
          <aside className="animate-slide-in-left fixed inset-y-0 left-0 w-[min(86vw,300px)] shadow-2xl">
            <SidebarContent isMobileDrawer onNavigate={() => setSidebarOpen(false)} />
          </aside>
        </div>
      )}

      {/* Main Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Clean Top Header Bar */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-border bg-surface/95 px-4 sm:px-6 lg:px-8 backdrop-blur-md">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open admin menu"
              className="lg:hidden inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-soft text-navy hover:text-teal cursor-pointer"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setSidebarCollapsed((prev) => !prev)}
              aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              className="hidden lg:inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-border bg-soft text-navy hover:border-teal hover:text-teal transition-colors cursor-pointer"
            >
              {sidebarCollapsed ? (
                <PanelLeftOpen className="h-4 w-4" aria-hidden="true" />
              ) : (
                <PanelLeftClose className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-widest text-teal leading-none">
                Adzura Consultancy
              </p>
              <p className="mt-0.5 font-heading text-sm sm:text-base font-extrabold text-navy truncate leading-tight">
                {activeNav?.label || 'Admin Workspace'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-border bg-surface px-3 py-1.5 text-xs font-semibold text-navy hover:border-teal hover:text-teal transition-colors"
            >
              <ExternalLink className="h-3.5 w-3.5 text-teal" aria-hidden="true" />
              <span className="hidden sm:inline">View Website</span>
              <span className="sm:hidden">Site</span>
            </Link>
          </div>
        </header>

        <main className="flex-1 px-4 pt-5 pb-24 sm:px-6 sm:pt-6 lg:p-8 max-w-[1400px] w-full mx-auto">
          <Outlet />
        </main>
      </div>

      {/* Mobile Fixed Bottom Navigation Bar */}
      <nav
        className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-border bg-surface/95 backdrop-blur-md px-1.5 py-1.5 grid grid-cols-5 gap-1 shadow-[0_-4px_20px_rgba(15,31,61,0.08)]"
        aria-label="Mobile Quick Navigation"
      >
        {MOBILE_BOTTOM_TABS.map((tab) => {
          const Icon = tab.icon;
          const badgeCount = tab.badgeKey ? badges[tab.badgeKey] : 0;

          return (
            <NavLink
              key={tab.to}
              to={tab.to}
              end={tab.end}
              className={({ isActive }) =>
                `relative flex flex-col items-center justify-center rounded-xl py-1.5 px-1 text-[10px] font-bold transition-colors ${
                  isActive ? 'bg-teal-soft text-teal' : 'text-slate hover:text-navy'
                }`
              }
            >
              <span className="relative">
                <Icon className="h-4 w-4" aria-hidden="true" />
                {badgeCount > 0 && (
                  <span className="absolute -top-1.5 -right-2.5 inline-flex h-4 min-w-4 items-center justify-center rounded-full bg-[#F5B942] px-1 text-[9px] font-extrabold text-[#0F1F3D] tabular-nums">
                    {badgeCount}
                  </span>
                )}
              </span>
              <span className="mt-1 truncate max-w-full">{tab.label}</span>
            </NavLink>
          );
        })}

        <button
          type="button"
          onClick={() => setSidebarOpen(true)}
          className="flex flex-col items-center justify-center rounded-xl py-1.5 px-1 text-[10px] font-bold text-navy hover:bg-soft cursor-pointer"
        >
          <Menu className="h-4 w-4" aria-hidden="true" />
          <span className="mt-1">Menu</span>
        </button>
      </nav>
    </div>
  );
}

import React, { useState } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useNotifications } from '../../context/NotificationContext';
import { Building2, LayoutDashboard, Users, IndianRupee, FileText, Wrench, UserSquare2, LogOut, Bell, Menu, X, BarChart3 } from 'lucide-react';
import { cn } from '../common/Button';
import { Logo } from '../common/Logo';

export default function AppLayout({ children }) {
  const { user, logout } = useAuth();
  const { unreadCount } = useNotifications();
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  React.useEffect(() => {
    if (!user) {
      navigate('/login');
    }
  }, [user, navigate]);

  if (!user) {
    return null;
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const ownerLinks = [
    { name: 'Dashboard', path: '/owner/dashboard', icon: LayoutDashboard },
    { name: 'Reports', path: '/owner/reports', icon: BarChart3 },
    { name: 'Properties', path: '/owner/properties', icon: Building2 },
    { name: 'Tenants', path: '/owner/tenants', icon: Users },
    { name: 'Rent', path: '/owner/rent', icon: IndianRupee },
    { name: 'Utilities', path: '/owner/utilities', icon: FileText },
    { name: 'Maintenance', path: '/owner/maintenance', icon: Wrench },
    { name: 'Workers', path: '/owner/workers', icon: UserSquare2 },
  ];

  const tenantLinks = [
    { name: 'Dashboard', path: '/tenant/dashboard', icon: LayoutDashboard },
    { name: 'Rent', path: '/tenant/rent', icon: IndianRupee },
    { name: 'Bills', path: '/tenant/utilities', icon: FileText },
    { name: 'Payments', path: '/tenant/payments', icon: FileText },
    { name: 'Complaints', path: '/tenant/complaints', icon: Wrench },
  ];

  const workerLinks = [
    { name: 'Dashboard', path: '/worker/dashboard', icon: LayoutDashboard },
    { name: 'Tasks', path: '/worker/tasks', icon: Wrench },
  ];

  const navLinks = 
    user.role === 'owner' ? ownerLinks : 
    user.role === 'tenant' ? tenantLinks : 
    workerLinks;

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between bg-card border-b border-border p-4 sticky top-0 z-20">
        <Logo iconClassName="h-6 w-6" textClassName="text-lg" />
        <div className="flex items-center gap-4">
          <button className="text-secondary hover:text-foreground relative" onClick={() => navigate(`/${user.role}/notifications`)}>
            <Bell className="h-5 w-5" />
            {unreadCount > 0 && <span className="absolute -top-1 -right-1 h-3 w-3 bg-primary rounded-full border-2 border-card"></span>}
          </button>
          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-foreground">
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Sidebar */}
      <aside className={cn(
        "fixed md:sticky top-0 left-0 z-30 h-screen w-64 bg-card border-r border-border flex-col transition-transform duration-300 ease-in-out md:translate-x-0",
        mobileMenuOpen ? "translate-x-0" : "-translate-x-full",
        "md:flex"
      )}>
        <div className="px-6 hidden md:flex items-center border-b border-border h-[73px]">
          <Logo iconClassName="h-7 w-7" textClassName="text-xl" />
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-4">
          <div className="mb-6 px-3">
            <p className="text-xs font-semibold text-secondary uppercase tracking-wider mb-2">Menu</p>
            <nav className="space-y-1">
              {navLinks.map((link) => {
                const isActive = location.pathname.startsWith(link.path);
                return (
                  <NavLink
                    key={link.name}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-md transition-colors text-sm font-medium",
                      isActive 
                        ? "bg-primary/10 text-primary" 
                        : "text-secondary hover:bg-background hover:text-foreground"
                    )}
                  >
                    <link.icon className={cn("h-5 w-5", isActive ? "text-primary" : "text-secondary")} />
                    {link.name}
                  </NavLink>
                );
              })}
            </nav>
          </div>
        </div>

        <div className="p-4 border-t border-border">
          <div className="flex items-center gap-3 mb-4 px-3 cursor-pointer hover:opacity-70 transition-opacity" onClick={() => navigate(`/${user.role}/profile`)}>
            <div className="h-10 w-10 rounded-full bg-background border border-border flex items-center justify-center text-primary font-bold">
              {user.name.charAt(0)}
            </div>
            <div>
              <p className="text-sm font-medium text-foreground">{user.name}</p>
              <p className="text-xs text-secondary capitalize">{user.role}</p>
            </div>
          </div>
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2.5 rounded-md w-full text-left text-sm font-medium text-secondary hover:bg-background hover:text-foreground transition-colors"
          >
            <LogOut className="h-5 w-5" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="hidden md:flex items-center justify-between bg-card border-b border-border h-[73px] px-8 sticky top-0 z-10">
          <h1 className="text-xl font-semibold text-foreground capitalize">
            {location.pathname.split('/').pop().replace('-', ' ') || 'Dashboard'}
          </h1>
          <div className="flex items-center gap-4">
            <button className="text-secondary hover:text-foreground relative p-2 bg-background rounded-full border border-border" onClick={() => navigate(`/${user.role}/notifications`)}>
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center border-2 border-background">
                  {unreadCount}
                </span>
              )}
            </button>
          </div>
        </header>
        <div className="flex-1 p-4 md:p-8 overflow-y-auto">
          {children}
        </div>
      </main>

      {/* Mobile Backdrop */}
      {mobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/20 z-20 md:hidden"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
    </div>
  );
}

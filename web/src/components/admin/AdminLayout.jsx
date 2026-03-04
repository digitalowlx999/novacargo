import { useState } from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
    LayoutDashboard, Package, CreditCard, HelpCircle,
    MessageSquare, Settings, LogOut, Menu, X, Ship, User
} from 'lucide-react';
import { clsx } from 'clsx';

function AdminLayout() {
    const [isSidebarOpen, setIsSidebarOpen] = useState(true);
    const { logout, admin } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/admin/login');
    };

    const menuItems = [
        { icon: <LayoutDashboard size={20} />, label: 'Dashboard', to: '/admin', end: true },
        { icon: <Package size={20} />, label: 'Shipments', to: '/admin/shipments' },
        { icon: <CreditCard size={20} />, label: 'Payments', to: '/admin/payments' },
        { icon: <HelpCircle size={20} />, label: 'Quotes', to: '/admin/quotes' },
        { icon: <MessageSquare size={20} />, label: 'Messages', to: '/admin/messages' },
        { icon: <Settings size={20} />, label: 'Settings', to: '/admin/settings' },
    ];

    return (
        <div className="flex h-screen bg-background overflow-hidden">
            {/* Sidebar */}
            <aside className={clsx(
                "fixed inset-y-0 left-0 z-50 w-64 bg-primary border-r border-border transition-transform duration-300 lg:static lg:translate-x-0",
                !isSidebarOpen && "-translate-x-full lg:hidden"
            )}>
                <div className="flex flex-col h-full">
                    <div className="p-6 border-b border-border mb-6">
                        <div className="flex items-center gap-3">
                            <Ship className="text-secondary h-8 w-8" />
                            <div>
                                <h1 className="text-white font-bold leading-none">NovaCargo</h1>
                                <span className="text-[10px] text-secondary uppercase tracking-[2px]">Admin</span>
                            </div>
                        </div>
                    </div>

                    <nav className="flex-grow px-4 space-y-2">
                        {menuItems.map((item) => (
                            <NavLink
                                key={item.to}
                                to={item.to}
                                end={item.end}
                                className={({ isActive }) => clsx(
                                    "flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-all",
                                    isActive ? "bg-secondary text-primary" : "text-text-muted hover:text-white hover:bg-surface/50"
                                )}
                            >
                                {item.icon}
                                <span>{item.label}</span>
                            </NavLink>
                        ))}
                    </nav>

                    <div className="p-4 border-t border-border">
                        <button
                            onClick={handleLogout}
                            className="flex items-center gap-3 w-full px-4 py-3 rounded-lg text-sm font-medium text-rose-500 hover:bg-rose-500/10 transition-all"
                        >
                            <LogOut size={20} />
                            <span>Sign Out</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <header className="h-16 bg-surface border-b border-border flex items-center justify-between px-8">
                    <button
                        onClick={() => setIsSidebarOpen(!isSidebarOpen)}
                        className="text-text-muted hover:text-white lg:hidden"
                    >
                        {isSidebarOpen ? <X size={24} /> : <Menu size={24} />}
                    </button>

                    <div className="flex items-center gap-4 ml-auto">
                        <div className="text-right hidden sm:block">
                            <div className="text-sm font-bold text-white leading-none">{admin?.name}</div>
                            <div className="text-[10px] text-text-muted mt-1 underline">Administrator</div>
                        </div>
                        <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center text-primary font-bold border-2 border-primary">
                            <User size={20} />
                        </div>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default AdminLayout;

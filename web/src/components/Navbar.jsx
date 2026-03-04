import { Link } from 'react-router-dom'
import { Menu, X, Ship, Globe } from 'lucide-react'
import { useState } from 'react'

function Navbar() {
    const [isOpen, setIsOpen] = useState(false)

    return (
        <nav className="bg-primary/95 backdrop-blur-md sticky top-0 z-50 border-b border-border">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex items-center gap-2">
                        <Link to="/" className="flex items-center gap-3 group">
                            <div className="bg-secondary p-2 rounded-lg transform group-hover:rotate-12 transition-transform">
                                <Ship className="h-6 w-6 text-primary" />
                            </div>
                            <div>
                                <span className="text-xl font-bold text-white tracking-tight">NovaCargo</span>
                                <span className="block text-[10px] text-secondary uppercase tracking-[0.2em] font-medium leading-none mt-1">International</span>
                            </div>
                        </Link>
                    </div>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-baseline space-x-8">
                            <NavLink to="/services">Services</NavLink>
                            <NavLink to="/track">Track</NavLink>
                            <NavLink to="/quote">Get a Quote</NavLink>
                            <NavLink to="/about">About Us</NavLink>
                            <NavLink to="/contact">Contact</NavLink>
                            <Link to="/quote" className="btn-gold ml-4">Ship Now</Link>
                        </div>
                    </div>

                    <div className="md:hidden">
                        <button onClick={() => setIsOpen(!isOpen)} className="text-text-muted hover:text-white p-2">
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="md:hidden bg-surface/95 border-b border-border animate-in slide-in-from-top duration-300">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        <MobileNavLink to="/services" onClick={() => setIsOpen(false)}>Services</MobileNavLink>
                        <MobileNavLink to="/track" onClick={() => setIsOpen(false)}>Track</MobileNavLink>
                        <MobileNavLink to="/quote" onClick={() => setIsOpen(false)}>Get a Quote</MobileNavLink>
                        <MobileNavLink to="/about" onClick={() => setIsOpen(false)}>About Us</MobileNavLink>
                        <MobileNavLink to="/contact" onClick={() => setIsOpen(false)}>Contact</MobileNavLink>
                    </div>
                </div>
            )}
        </nav>
    )
}

function NavLink({ to, children }) {
    return (
        <Link to={to} className="text-text-muted hover:text-white px-3 py-2 text-sm font-medium transition-colors">
            {children}
        </Link>
    )
}

function MobileNavLink({ to, children, onClick }) {
    return (
        <Link
            to={to}
            onClick={onClick}
            className="text-text-muted hover:text-white block px-3 py-2 text-base font-medium"
        >
            {children}
        </Link>
    )
}

export default Navbar

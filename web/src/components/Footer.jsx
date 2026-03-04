import { Link } from 'react-router-dom'
import { Ship, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react'

function Footer() {
    const year = new Date().getFullYear()

    return (
        <footer className="bg-primary/50 border-t border-border pt-16 pb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    <div className="col-span-1 md:col-span-1">
                        <Link to="/" className="flex items-center gap-3 mb-6">
                            <Ship className="h-8 w-8 text-secondary" />
                            <div className="flex flex-col">
                                <span className="text-xl font-bold text-white leading-none">NovaCargo</span>
                                <span className="text-[10px] text-secondary uppercase tracking-[2px] mt-1">International</span>
                            </div>
                        </Link>
                        <p className="text-text-muted text-sm leading-relaxed mb-6">
                            Leading the way in global logistics with innovative solutions and unparalleled efficiency. Fast, secure, and reliable.
                        </p>
                        <div className="flex space-x-4">
                            <SocialIcon icon={<Facebook className="h-5 w-5" />} />
                            <SocialIcon icon={<Twitter className="h-5 w-5" />} />
                            <SocialIcon icon={<Instagram className="h-5 w-5" />} />
                            <SocialIcon icon={<Linkedin className="h-5 w-5" />} />
                        </div>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-6">Our Services</h3>
                        <ul className="space-y-4">
                            <li><FooterLink to="/services">Air Freight</FooterLink></li>
                            <li><FooterLink to="/services">Ocean Freight</FooterLink></li>
                            <li><FooterLink to="/services">Land Transport</FooterLink></li>
                            <li><FooterLink to="/services">Warehouse Solutions</FooterLink></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-6">Quick Links</h3>
                        <ul className="space-y-4">
                            <li><FooterLink to="/track">Track Shipment</FooterLink></li>
                            <li><FooterLink to="/quote">Get a Quote</FooterLink></li>
                            <li><FooterLink to="/about">About Us</FooterLink></li>
                            <li><FooterLink to="/contact">Support</FooterLink></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-white font-semibold mb-6">Contact Us</h3>
                        <ul className="space-y-4 text-sm text-text-muted">
                            <li>123 Cargo Lane, Logistics City</li>
                            <li>support@novacargo.com</li>
                            <li>+1 (800) 000-0000</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-border/50 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-text-muted text-xs">
                        © {year} NovaCargo International. All rights reserved.
                    </p>
                    <div className="flex space-x-6 text-xs text-text-muted">
                        <Link to="#" className="hover:text-secondary">Privacy Policy</Link>
                        <Link to="#" className="hover:text-secondary">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}

function SocialIcon({ icon }) {
    return (
        <a href="#" className="p-2 rounded-full bg-surface border border-border text-text-muted hover:text-secondary hover:border-secondary transition-all">
            {icon}
        </a>
    )
}

function FooterLink({ to, children }) {
    return (
        <Link to={to} className="text-text-muted hover:text-white transition-colors">
            {children}
        </Link>
    )
}

export default Footer

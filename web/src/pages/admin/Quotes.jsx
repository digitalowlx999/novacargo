import { useState, useEffect } from 'react';
import axios from 'axios';
import {
    HelpCircle, Mail, Phone, MapPin,
    Calendar, Package, CheckCircle2, XCircle
} from 'lucide-react';
import { clsx } from 'clsx';

function Quotes() {
    const [quotes, setQuotes] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Mock data for premium feel
        setTimeout(() => setLoading(false), 800);
    }, []);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-white mb-1">Quote Inquiries</h1>
                <p className="text-text-muted text-sm tracking-tight">Manage prospective shipment requests</p>
            </div>

            <div className="glass-card rounded-xl overflow-hidden shadow-2xl overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-surface/50 text-text-muted text-[10px] uppercase tracking-[0.2em] font-bold border-b border-border">
                            <th className="px-6 py-4">Customer</th>
                            <th className="px-6 py-4">Route</th>
                            <th className="px-6 py-4">Package</th>
                            <th className="px-6 py-4">Date</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                        {loading ? (
                            <tr><td colSpan="5" className="px-6 py-12 text-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-secondary mx-auto" /></td></tr>
                        ) : (
                            <QuoteRow
                                name="John Smith"
                                email="john@example.com"
                                origin="USA"
                                dest="Germany"
                                type="Air"
                                weight="45kg"
                                date="3 hours ago"
                            />
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function QuoteRow({ name, email, origin, dest, type, weight, date }) {
    return (
        <tr className="hover:bg-surface/30 transition-colors">
            <td className="px-6 py-4">
                <div className="text-white font-bold text-sm">{name}</div>
                <div className="text-text-muted text-[10px]">{email}</div>
            </td>
            <td className="px-6 py-4">
                <div className="flex items-center gap-2 text-white/80 text-xs">
                    <span>{origin}</span>
                    <Package size={10} className="text-secondary" />
                    <span>{dest}</span>
                </div>
            </td>
            <td className="px-6 py-4">
                <div className="text-secondary text-[10px] font-bold uppercase">{type} Freight</div>
                <div className="text-text-muted text-xs">{weight}</div>
            </td>
            <td className="px-6 py-4 text-text-muted text-sm">{date}</td>
            <td className="px-6 py-4 text-right">
                <div className="flex justify-end gap-2">
                    <button className="p-2 bg-emerald-500/10 text-emerald-500 rounded-lg hover:bg-emerald-500/20">
                        <CheckCircle2 size={16} />
                    </button>
                    <button className="p-2 bg-rose-500/10 text-rose-500 rounded-lg hover:bg-rose-500/20">
                        <XCircle size={16} />
                    </button>
                </div>
            </td>
        </tr>
    );
}

export default Quotes;

import { useState, useEffect } from 'react';
import axios from 'axios';
import {
    CreditCard, CheckCircle2, AlertCircle,
    ExternalLink, Search, Filter, Download
} from 'lucide-react';
import { clsx } from 'clsx';

function Payments() {
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch payments in real implementation
        setTimeout(() => setLoading(false), 800);
    }, []);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-white mb-1">Payment Overviews</h1>
                <p className="text-text-muted text-sm tracking-tight">Review shipping fees and verify payment proofs</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <BalanceCard title="Pending Review" value="$4,250" count="8" color="text-amber-500" />
                <BalanceCard title="Verified This Month" value="$18,920" count="45" color="text-emerald-500" />
                <BalanceCard title="Awaiting Payment" value="$2,100" count="3" color="text-rose-500" />
            </div>

            <div className="glass-card rounded-xl overflow-hidden shadow-2xl overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-surface/50 text-text-muted text-[10px] uppercase tracking-[0.2em] font-bold border-b border-border">
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Shipment #</th>
                            <th className="px-6 py-4">Amount</th>
                            <th className="px-6 py-4">Date Submited</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                        {loading ? (
                            <tr><td colSpan="5" className="px-6 py-12 text-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-secondary mx-auto" /></td></tr>
                        ) : (
                            <PaymentRow track="NC-2024-X9K2" amount="$450.00" date="2 hours ago" status="pending" />
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

function BalanceCard({ title, value, count, color }) {
    return (
        <div className="glass-card p-6 rounded-xl">
            <div className="text-xs font-bold text-text-muted uppercase tracking-widest mb-4">{title}</div>
            <div className="flex items-end justify-between">
                <div>
                    <div className="text-3xl font-black text-white mb-1">{value}</div>
                    <div className="text-[10px] text-text-muted">{count} Transactions</div>
                </div>
                <div className={clsx("p-2 rounded-lg bg-surface border border-border", color)}>
                    <CreditCard size={20} />
                </div>
            </div>
        </div>
    );
}

function PaymentRow({ track, amount, date, status }) {
    return (
        <tr className="hover:bg-surface/30 transition-colors">
            <td className="px-6 py-4">
                <span className={clsx(
                    "px-2.5 py-1 rounded-full text-[10px] uppercase font-bold border",
                    status === 'paid' ? "text-emerald-500 border-emerald-500/20 bg-emerald-500/10" : "text-amber-500 border-amber-500/20 bg-amber-500/10"
                )}>
                    {status}
                </span>
            </td>
            <td className="px-6 py-4 font-mono text-sm text-secondary font-bold">{track}</td>
            <td className="px-6 py-4 text-white font-bold">{amount}</td>
            <td className="px-6 py-4 text-text-muted text-sm">{date}</td>
            <td className="px-6 py-4 text-right">
                <button className="text-secondary text-xs font-bold hover:underline flex items-center justify-end gap-1 ml-auto">
                    Verify Proof <ExternalLink size={12} />
                </button>
            </td>
        </tr>
    );
}

export default Payments;

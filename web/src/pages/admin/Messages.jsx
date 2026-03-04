import { useState, useEffect } from 'react';
import axios from 'axios';
import {
    MessageSquare, Mail, User, Clock,
    Trash2, CheckCircle2, Search
} from 'lucide-react';
import { clsx } from 'clsx';

function Messages() {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Mock data
        setTimeout(() => setLoading(false), 800);
    }, []);

    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-2xl font-bold text-white mb-1">Inbound Messages</h1>
                <p className="text-text-muted text-sm tracking-tight">Direct inquiries from the contact form</p>
            </div>

            <div className="glass-card rounded-xl overflow-hidden shadow-2xl">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-surface/50 text-text-muted text-[10px] uppercase tracking-[0.2em] font-bold border-b border-border">
                                <th className="px-6 py-4">Sender</th>
                                <th className="px-6 py-4">Subject</th>
                                <th className="px-6 py-4">Message Preview</th>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4 text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border/50">
                            {loading ? (
                                <tr><td colSpan="5" className="px-6 py-12 text-center"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-secondary mx-auto" /></td></tr>
                            ) : (
                                <MessageRow
                                    name="Alice Brown"
                                    email="alice@example.com"
                                    subject="Shipment Delay Query"
                                    message="I would like to know why my package NC-2024-X9... "
                                    date="Yesterday"
                                />
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

function MessageRow({ name, email, subject, message, date }) {
    return (
        <tr className="hover:bg-surface/30 transition-colors">
            <td className="px-6 py-4">
                <div className="text-white font-bold text-sm tracking-tight">{name}</div>
                <div className="text-text-muted text-[10px]">{email}</div>
            </td>
            <td className="px-6 py-4">
                <div className="text-secondary text-xs uppercase font-bold">{subject}</div>
            </td>
            <td className="px-6 py-4">
                <p className="text-text-muted text-xs truncate max-w-xs">{message}</p>
            </td>
            <td className="px-6 py-4 text-text-muted text-sm whitespace-nowrap">{date}</td>
            <td className="px-6 py-4 text-right">
                <div className="flex justify-end gap-2">
                    <button className="p-2 bg-surface border border-border text-text-muted hover:text-white rounded-lg">
                        <Mail size={16} />
                    </button>
                    <button className="p-2 bg-rose-500/10 text-rose-500 rounded-lg hover:bg-rose-500/20 transition-all">
                        <Trash2 size={16} />
                    </button>
                </div>
            </td>
        </tr>
    );
}

export default Messages;

import { useState, useEffect } from 'react';
import {
    Package, TrendingUp, CheckCircle, Clock,
    AlertCircle, ArrowUpRight, ArrowDownRight
} from 'lucide-react';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import axios from 'axios';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);

function Dashboard() {
    const [stats, setStats] = useState({
        total: 0,
        active: 0,
        delivered: 0,
        pendingPayments: 0
    });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch stats from backend in real implementation
        // For now, mock some data for the premium feel
        setTimeout(() => setLoading(false), 1000);
    }, []);

    const doughnutData = {
        labels: ['In Transit', 'Delivered', 'Hold'],
        datasets: [{
            data: [12, 19, 3],
            backgroundColor: ['#1E6FD9', '#22C55E', '#F59E0B'],
            borderWidth: 0,
        }]
    };

    const barData = {
        labels: ['Air', 'Sea', 'Land'],
        datasets: [{
            label: 'Shipments by Type',
            data: [65, 59, 80],
            backgroundColor: '#C9A84C',
            borderRadius: 8,
        }]
    };

    if (loading) return (
        <div className="flex items-center justify-center min-h-[400px]">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-secondary" />
        </div>
    );

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            <div>
                <h1 className="text-2xl font-bold text-white mb-2">Dashboard Overview</h1>
                <p className="text-text-muted text-sm">Welcome back. Here's what's happening today.</p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard title="Total Shipments" value="1,284" change="+12.5%" icon={<Package />} />
                <StatCard title="Active Shipments" value="142" change="+3.2%" icon={<TrendingUp />} />
                <StatCard title="Delivered" value="1,142" change="+18.7%" icon={<CheckCircle />} color="text-emerald-500" />
                <StatCard title="Pending Payments" value="$12,450" change="-2.1%" icon={<Clock />} color="text-amber-500" />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Charts */}
                <div className="glass-card p-6 rounded-xl">
                    <h3 className="text-white font-bold mb-6">Shipment Status Distribution</h3>
                    <div className="h-[300px] flex items-center justify-center">
                        <Doughnut data={doughnutData} options={{ maintainAspectRatio: false }} />
                    </div>
                </div>

                <div className="glass-card p-6 rounded-xl">
                    <h3 className="text-white font-bold mb-6">Transport Mode Volume</h3>
                    <div className="h-[300px]">
                        <Bar data={barData} options={{ maintainAspectRatio: false, plugins: { legend: { display: false } } }} />
                    </div>
                </div>
            </div>

            {/* Recent Shipments Table */}
            <div className="glass-card rounded-xl overflow-hidden">
                <div className="p-6 border-b border-border flex items-center justify-between">
                    <h3 className="text-white font-bold">Recent Shipments</h3>
                    <button className="text-secondary text-sm font-bold hover:underline">View All</button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-surface/50 text-text-muted text-[10px] uppercase tracking-widest font-bold">
                                <th className="px-6 py-4">Tracking #</th>
                                <th className="px-6 py-4">Receiver</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Location</th>
                                <th className="px-6 py-4">Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-border">
                            <TableRow
                                track="NC-2024-X9K2P1L0"
                                receiver="Sarah Johnson"
                                status="In Transit"
                                statusColor="text-blue-500"
                                location="London, UK"
                                date="2 hours ago"
                            />
                            <TableRow
                                track="NC-2024-M4N8B2V1"
                                receiver="Michael Chen"
                                status="Delivered"
                                statusColor="text-emerald-500"
                                location="Singapore"
                                date="5 hours ago"
                            />
                            <TableRow
                                track="NC-2024-Q3W7E5R9"
                                receiver="Emma Wilson"
                                status="Processing"
                                statusColor="text-amber-500"
                                location="New York, US"
                                date="Yesterday"
                            />
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

function StatCard({ title, value, change, icon, color = "text-secondary" }) {
    const isPositive = change.startsWith('+');
    return (
        <div className="glass-card p-6 rounded-xl group hover:border-secondary transition-all">
            <div className="flex justify-between items-start mb-4">
                <div className={clsx("p-3 rounded-lg bg-surface border border-border group-hover:border-secondary transition-colors", color)}>
                    {icon}
                </div>
                <div className={clsx(
                    "flex items-center text-xs font-bold",
                    isPositive ? "text-emerald-500" : "text-rose-500"
                )}>
                    {isPositive ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                    {change}
                </div>
            </div>
            <div className="text-2xl font-bold text-white mb-1">{value}</div>
            <div className="text-xs text-text-muted uppercase tracking-wider">{title}</div>
        </div>
    );
}

function TableRow({ track, receiver, status, statusColor, location, date }) {
    return (
        <tr className="hover:bg-surface/30 transition-colors">
            <td className="px-6 py-4 font-mono text-sm text-secondary font-bold">{track}</td>
            <td className="px-6 py-4 text-white text-sm">{receiver}</td>
            <td className="px-6 py-4 text-sm font-medium">
                <span className={clsx("flex items-center gap-1.5", statusColor)}>
                    <div className={clsx("h-1.5 w-1.5 rounded-full fill-current", statusColor.replace('text-', 'bg-'))} />
                    {status}
                </span>
            </td>
            <td className="px-6 py-4 text-text-muted text-sm">{location}</td>
            <td className="px-6 py-4 text-text-muted text-sm">{date}</td>
        </tr>
    );
}

export default Dashboard;

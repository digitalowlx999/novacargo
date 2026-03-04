import { useState, useEffect } from 'react';
import axios from 'axios';
import {
    Plus, Search, Filter, MoreVertical,
    Edit, Trash2, Eye, MapPin, Package,
    AlertCircle, CheckCircle2, Info
} from 'lucide-react';
import { clsx } from 'clsx';
import { Link } from 'react-router-dom';

function Shipments() {
    const [shipments, setShipments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        fetchShipments();
    }, []);

    const fetchShipments = async () => {
        try {
            setLoading(true);
            const res = await axios.get('/api/admin/shipments');
            setShipments(res.data);
        } catch (err) {
            console.error('Failed to fetch shipments');
        } finally {
            setLoading(false);
        }
    };

    const filteredShipments = shipments.filter(s =>
        s.trackingNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        s.receiverName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-white mb-1">Shipment Management</h1>
                    <p className="text-text-muted text-sm tracking-tight font-medium">Manage, track and update all cargo shipments</p>
                </div>
                <button
                    onClick={() => setIsCreateModalOpen(true)}
                    className="btn-gold flex items-center gap-2"
                >
                    <Plus size={18} /> New Shipment
                </button>
            </div>

            {/* Filters & Search */}
            <div className="flex flex-col md:flex-row gap-4">
                <div className="relative flex-grow">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted h-5 w-5" />
                    <input
                        type="text"
                        placeholder="Search by tracking # or receiver..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="form-input pl-10"
                    />
                </div>
                <button className="bg-surface border border-border px-4 py-2 rounded-lg text-text-muted flex items-center gap-2 hover:text-white transition-colors">
                    <Filter size={18} /> Filters
                </button>
            </div>

            {/* Data Table */}
            <div className="glass-card rounded-xl overflow-hidden shadow-2xl overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="bg-surface/50 text-text-muted text-[10px] uppercase tracking-[0.2em] font-bold border-b border-border">
                            <th className="px-6 py-4">Status</th>
                            <th className="px-6 py-4">Tracking Number</th>
                            <th className="px-6 py-4">Sender / Receiver</th>
                            <th className="px-6 py-4">Origin / Dest</th>
                            <th className="px-6 py-4">Payment</th>
                            <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                        {loading ? (
                            <tr>
                                <td colSpan="6" className="px-6 py-12 text-center">
                                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-secondary mx-auto" />
                                </td>
                            </tr>
                        ) : filteredShipments.length === 0 ? (
                            <tr>
                                <td colSpan="6" className="px-6 py-20 text-center">
                                    <Package className="h-12 w-12 text-text-muted mx-auto mb-4 opacity-20" />
                                    <p className="text-text-muted">No shipments found</p>
                                </td>
                            </tr>
                        ) : filteredShipments.map((s) => (
                            <ShipmentRow key={s.id} shipment={s} />
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Create Modal Placeholder */}
            {isCreateModalOpen && (
                <CreateShipmentModal onClose={() => setIsCreateModalOpen(false)} onCreated={fetchShipments} />
            )}
        </div>
    );
}

function ShipmentRow({ shipment }) {
    const statusColors = {
        order_received: 'text-blue-500 bg-blue-500/10 border-blue-500/20',
        processing: 'text-amber-500 bg-amber-500/10 border-amber-500/20',
        delivered: 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20',
        on_hold: 'text-rose-500 bg-rose-500/10 border-rose-500/20',
    };

    return (
        <tr className="hover:bg-surface/30 transition-colors">
            <td className="px-6 py-4">
                <span className={clsx(
                    "px-2.5 py-1 rounded-full text-[10px] uppercase font-bold border transition-all",
                    statusColors[shipment.currentStatus] || 'text-text-muted bg-surface border-border'
                )}>
                    {shipment.currentStatus.replace('_', ' ')}
                </span>
            </td>
            <td className="px-6 py-4 font-mono text-sm text-secondary font-bold tracking-tight">
                <Link to={`/admin/shipments/${shipment.id}`} className="hover:underline">{shipment.trackingNumber}</Link>
            </td>
            <td className="px-6 py-4">
                <div className="text-white text-xs font-bold font-mono mb-1">{shipment.senderName}</div>
                <div className="text-text-muted text-[10px] flex items-center gap-1">
                    <ArrowRight size={8} /> {shipment.receiverName}
                </div>
            </td>
            <td className="px-6 py-4">
                <div className="text-white/80 text-xs font-medium mb-1">{shipment.senderCountry}</div>
                <div className="text-text-muted text-[10px] flex items-center gap-1 italic">
                    <MapPin size={8} /> {shipment.receiverCountry}
                </div>
            </td>
            <td className="px-6 py-4">
                {shipment.paymentStatus === 'paid' ? (
                    <span className="flex items-center gap-1.5 text-emerald-500 text-[10px] font-bold">
                        <CheckCircle2 size={12} /> PAID
                    </span>
                ) : (
                    <span className="flex items-center gap-1.5 text-rose-500 text-[10px] font-bold">
                        <AlertCircle size={12} /> {shipment.paymentStatus.toUpperCase()}
                    </span>
                )}
            </td>
            <td className="px-6 py-4 text-right">
                <div className="flex justify-end gap-2">
                    <Link to={`/admin/shipments/${shipment.id}`} className="p-2 hover:bg-surface rounded-lg text-text-muted hover:text-white transition-all">
                        <Eye size={16} />
                    </Link>
                    <button className="p-2 hover:bg-surface rounded-lg text-text-muted hover:text-white transition-all">
                        <Edit size={16} />
                    </button>
                    <button className="p-2 hover:bg-rose-500/10 rounded-lg text-text-muted hover:text-rose-500 transition-all">
                        <Trash2 size={16} />
                    </button>
                </div>
            </td>
        </tr>
    );
}

function ArrowRight({ size }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
        </svg>
    );
}

function CreateShipmentModal({ onClose, onCreated }) {
    const [loading, setLoading] = useState(false);
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        senderName: '', senderEmail: '', senderPhone: '', senderAddress: '', senderCountry: '',
        receiverName: '', receiverEmail: '', receiverPhone: '', receiverAddress: '', receiverCountry: '',
        shippingType: 'air', weightKg: '', dimensions: '', packageDescription: '',
        estimatedDelivery: '', shippingCost: '', currency: 'USD'
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await axios.post('/api/admin/shipments', formData);
            onCreated();
            onClose();
        } catch (err) {
            alert('Failed to create shipment');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm">
            <div className="glass-card w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl animate-in zoom-in duration-300">
                <div className="p-8 border-b border-border flex justify-between items-center sticky top-0 bg-primary/95 backdrop-blur-md z-10">
                    <div>
                        <h2 className="text-2xl font-bold text-white">Create New Shipment</h2>
                        <p className="text-text-muted text-sm">Fill in the details to register a new cargo shipment</p>
                    </div>
                    <button onClick={onClose} className="p-2 text-text-muted hover:text-white"><X size={24} /></button>
                </div>

                <form onSubmit={handleSubmit} className="p-8 space-y-10">
                    {/* Step Tabs/Indicator */}
                    <div className="flex gap-4 border-b border-border mb-8 pb-4">
                        <StepTab active={step === 1} label="1. Sender Info" onClick={() => setStep(1)} />
                        <StepTab active={step === 2} label="2. Receiver Info" onClick={() => setStep(2)} />
                        <StepTab active={step === 3} label="3. Package Details" onClick={() => setStep(3)} />
                    </div>

                    {step === 1 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in slide-in-from-left duration-300">
                            <FormGroup label="Sender Name">
                                <input required type="text" className="form-input" value={formData.senderName} onChange={(e) => setFormData({ ...formData, senderName: e.target.value })} />
                            </FormGroup>
                            <FormGroup label="Sender Email">
                                <input required type="email" className="form-input" value={formData.senderEmail} onChange={(e) => setFormData({ ...formData, senderEmail: e.target.value })} />
                            </FormGroup>
                            <FormGroup label="Sender Phone">
                                <input type="text" className="form-input" value={formData.senderPhone} onChange={(e) => setFormData({ ...formData, senderPhone: e.target.value })} />
                            </FormGroup>
                            <FormGroup label="Sender Country">
                                <input required type="text" className="form-input" value={formData.senderCountry} onChange={(e) => setFormData({ ...formData, senderCountry: e.target.value })} />
                            </FormGroup>
                            <div className="md:col-span-2">
                                <FormGroup label="Sender Address">
                                    <textarea rows="2" className="form-input" value={formData.senderAddress} onChange={(e) => setFormData({ ...formData, senderAddress: e.target.value })}></textarea>
                                </FormGroup>
                            </div>
                        </div>
                    )}

                    {step === 2 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in slide-in-from-right duration-300">
                            <FormGroup label="Receiver Name">
                                <input required type="text" className="form-input" value={formData.receiverName} onChange={(e) => setFormData({ ...formData, receiverName: e.target.value })} />
                            </FormGroup>
                            <FormGroup label="Receiver Email">
                                <input required type="email" className="form-input" value={formData.receiverEmail} onChange={(e) => setFormData({ ...formData, receiverEmail: e.target.value })} />
                            </FormGroup>
                            <FormGroup label="Receiver Phone">
                                <input type="text" className="form-input" value={formData.receiverPhone} onChange={(e) => setFormData({ ...formData, receiverPhone: e.target.value })} />
                            </FormGroup>
                            <FormGroup label="Receiver Country">
                                <input required type="text" className="form-input" value={formData.receiverCountry} onChange={(e) => setFormData({ ...formData, receiverCountry: e.target.value })} />
                            </FormGroup>
                            <div className="md:col-span-2">
                                <FormGroup label="Receiver Address">
                                    <textarea rows="2" className="form-input" value={formData.receiverAddress} onChange={(e) => setFormData({ ...formData, receiverAddress: e.target.value })}></textarea>
                                </FormGroup>
                            </div>
                        </div>
                    )}

                    {step === 3 && (
                        <div className="space-y-8 animate-in slide-in-from-right duration-300">
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <FormGroup label="Shipping Type">
                                    <select className="form-input" value={formData.shippingType} onChange={(e) => setFormData({ ...formData, shippingType: e.target.value })}>
                                        <option value="air">Air Freight</option>
                                        <option value="sea">Sea Freight</option>
                                        <option value="land">Land Transport</option>
                                    </select>
                                </FormGroup>
                                <FormGroup label="Weight (kg)">
                                    <input type="number" step="0.01" className="form-input" value={formData.weightKg} onChange={(e) => setFormData({ ...formData, weightKg: e.target.value })} />
                                </FormGroup>
                                <FormGroup label="Estimated Delivery">
                                    <input type="date" className="form-input" value={formData.estimatedDelivery} onChange={(e) => setFormData({ ...formData, estimatedDelivery: e.target.value })} />
                                </FormGroup>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <FormGroup label="Currency">
                                    <input type="text" className="form-input text-secondary" value={formData.currency} onChange={(e) => setFormData({ ...formData, currency: e.target.value })} placeholder="USD" />
                                </FormGroup>
                                <FormGroup label="Shipping Cost">
                                    <input type="number" className="form-input" value={formData.shippingCost} onChange={(e) => setFormData({ ...formData, shippingCost: e.target.value })} />
                                </FormGroup>
                            </div>
                            <FormGroup label="Package Description">
                                <textarea required rows="3" className="form-input" value={formData.packageDescription} onChange={(e) => setFormData({ ...formData, packageDescription: e.target.value })} placeholder="Detailed items description..."></textarea>
                            </FormGroup>
                        </div>
                    )}

                    <div className="flex justify-between pt-8 border-t border-border">
                        <button
                            type="button"
                            onClick={onClose}
                            className="text-text-muted hover:text-white font-medium"
                        >
                            Cancel
                        </button>
                        <div className="flex gap-4">
                            {step > 1 && (
                                <button type="button" onClick={() => setStep(step - 1)} className="px-6 py-2 border border-border text-white rounded-lg">Back</button>
                            )}
                            {step < 3 ? (
                                <button type="button" onClick={() => setStep(step + 1)} className="btn-gold px-10">Next</button>
                            ) : (
                                <button type="submit" disabled={loading} className="btn-gold px-12 flex items-center gap-2">
                                    {loading ? 'Creating...' : 'Create Shipment & Tracking #'}
                                </button>
                            )}
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}

function StepTab({ active, label, onClick }) {
    return (
        <button
            type="button"
            onClick={onClick}
            className={clsx(
                "px-4 py-2 text-xs font-bold uppercase tracking-widest border-b-2 transition-all",
                active ? "border-secondary text-secondary" : "border-transparent text-text-muted hover:text-white"
            )}
        >
            {label}
        </button>
    );
}

function FormGroup({ label, children }) {
    return (
        <div className="space-y-2">
            <label className="text-[10px] uppercase font-bold text-text-muted tracking-widest">{label}</label>
            {children}
        </div>
    );
}

export default Shipments;

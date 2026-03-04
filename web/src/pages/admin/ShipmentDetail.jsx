import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import {
    ArrowLeft, Save, Plus, Trash2,
    CheckCircle2, AlertTriangle, Clock,
    MapPin, Package, DollarSign, Upload
} from 'lucide-react';
import { clsx } from 'clsx';

function ShipmentDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [shipment, setShipment] = useState(null);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // Status update state
    const [newStatus, setNewStatus] = useState('');
    const [newLocation, setNewLocation] = useState('');
    const [newDescription, setNewDescription] = useState('');

    useEffect(() => {
        fetchShipment();
    }, [id]);

    const fetchShipment = async () => {
        try {
            setLoading(true);
            const res = await axios.get(`/api/admin/shipments/${id}`);
            setShipment(res.data);
            setNewStatus(res.data.currentStatus);
            setNewLocation(res.data.currentLocation);
        } catch (err) {
            console.error('Failed to fetch shipment');
        } finally {
            setLoading(false);
        }
    };

    const handleUpdateStatus = async (e) => {
        e.preventDefault();
        setSaving(true);
        try {
            await axios.post(`/api/admin/shipments/${id}/status`, {
                status: newStatus,
                location: newLocation,
                description: newDescription
            });
            setNewDescription('');
            fetchShipment();
        } catch (err) {
            alert('Failed to update status');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <div className="p-8"><div className="animate-spin rounded-full h-8 w-8 border-b-2 border-secondary mx-auto" /></div>;
    if (!shipment) return <div className="p-8 text-white">Shipment not found</div>;

    return (
        <div className="space-y-8 max-w-6xl">
            <div className="flex items-center justify-between">
                <button onClick={() => navigate('/admin/shipments')} className="flex items-center gap-2 text-text-muted hover:text-white transition-colors">
                    <ArrowLeft size={20} /> Back to Shipments
                </button>
                <div className="flex gap-4">
                    <button className="px-4 py-2 bg-surface border border-border text-white rounded-lg flex items-center gap-2 hover:bg-surface/80">
                        <DollarSign size={18} /> Manage Payment
                    </button>
                    <button className="px-4 py-2 bg-rose-500/10 border border-rose-500/20 text-rose-500 rounded-lg flex items-center gap-2 hover:bg-rose-500/20">
                        <Trash2 size={18} /> Delete
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Left Column: Details & Forms */}
                <div className="lg:col-span-2 space-y-8">
                    <div className="glass-card p-8 rounded-2xl">
                        <div className="flex items-center gap-4 mb-8">
                            <div className="bg-secondary/20 p-3 rounded-xl text-secondary">
                                <Package size={24} />
                            </div>
                            <div>
                                <h1 className="text-2xl font-bold text-white leading-none mb-1">{shipment.trackingNumber}</h1>
                                <p className="text-text-muted text-sm">Created on {new Date(shipment.createdAt).toLocaleDateString()}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-8 border-y border-border/50">
                            <InfoBlock title="Sender Details" items={[
                                { label: 'Name', value: shipment.senderName },
                                { label: 'Email', value: shipment.senderEmail },
                                { label: 'Country', value: shipment.senderCountry },
                            ]} />
                            <InfoBlock title="Receiver Details" items={[
                                { label: 'Name', value: shipment.receiverName },
                                { label: 'Email', value: shipment.receiverEmail },
                                { label: 'Country', value: shipment.receiverCountry },
                            ]} />
                        </div>

                        <div className="pt-8">
                            <h3 className="text-white font-bold mb-4">Update Shipment Status</h3>
                            <form onSubmit={handleUpdateStatus} className="space-y-4">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <FormGroup label="New Status">
                                        <select className="form-input" value={newStatus} onChange={(e) => setNewStatus(e.target.value)}>
                                            <option value="order_received">Order Received</option>
                                            <option value="processing">Processing</option>
                                            <option value="departed_origin">Departed Origin</option>
                                            <option value="in_transit">In Transit</option>
                                            <option value="arrived_destination">Arrived Destination</option>
                                            <option value="customs_hold">Customs Hold</option>
                                            <option value="delivered">Delivered</option>
                                            <option value="on_hold">On Hold</option>
                                            <option value="cancelled">Cancelled</option>
                                        </select>
                                    </FormGroup>
                                    <FormGroup label="Current Location">
                                        <input type="text" className="form-input" value={newLocation} onChange={(e) => setNewLocation(e.target.value)} placeholder="e.g. Dubai Hub" />
                                    </FormGroup>
                                </div>
                                <FormGroup label="Timeline Description (Visible to Client)">
                                    <textarea
                                        required
                                        rows="3"
                                        className="form-input"
                                        value={newDescription}
                                        onChange={(e) => setNewDescription(e.target.value)}
                                        placeholder="Briefly describe the current milestone (e.g. Package cleared customs and is ready for local delivery)"
                                    ></textarea>
                                </FormGroup>
                                <button type="submit" disabled={saving} className="btn-gold px-10 flex items-center gap-2">
                                    {saving ? 'Updating...' : <><Save size={18} /> Update Status & Notify Client</>}
                                </button>
                            </form>
                        </div>
                    </div>

                    <div className="glass-card p-8 rounded-2xl">
                        <h3 className="text-white font-bold mb-8 flex items-center gap-2">
                            <Clock className="text-secondary" size={20} /> Complete Tracking History
                        </h3>
                        <div className="space-y-6">
                            {shipment.trackingHistory?.map((update, idx) => (
                                <div key={update.id} className="relative pl-8 border-l-2 border-border/50 pb-6 last:pb-0">
                                    <div className={clsx(
                                        "absolute -left-[9px] top-0 h-4 w-4 rounded-full border-2",
                                        idx === 0 ? "bg-secondary border-secondary" : "bg-background border-border"
                                    )} />
                                    <div className="flex justify-between mb-1">
                                        <span className="text-white font-bold text-sm tracking-tight">{update.status.replace('_', ' ').toUpperCase()}</span>
                                        <span className="text-text-muted text-[10px]">{new Date(update.createdAt).toLocaleString()}</span>
                                    </div>
                                    <div className="text-secondary text-[10px] font-bold mb-2 flex items-center gap-1">
                                        <MapPin size={10} /> {update.location}
                                    </div>
                                    <p className="text-text-muted text-xs leading-relaxed bg-surface/30 p-3 rounded-lg border border-border/20">
                                        {update.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Right Column: Mini Cards */}
                <div className="space-y-6">
                    <div className="glass-card p-6 rounded-2xl">
                        <h4 className="text-white font-bold mb-4 text-sm">Package Specs</h4>
                        <div className="space-y-3">
                            <DetailRow label="Shipping Type" value={shipment.shippingType.toUpperCase()} />
                            <DetailRow label="Weight" value={`${shipment.weightKg} kg`} />
                            <DetailRow label="Dimensions" value={shipment.dimensions || 'N/A'} />
                            <DetailRow label="Declared Value" value={`${shipment.currency} ${shipment.declaredValue || '0.00'}`} />
                        </div>
                    </div>

                    <div className="glass-card p-6 rounded-2xl border-l-4 border-secondary">
                        <div className="flex items-center justify-between mb-4">
                            <h4 className="text-white font-bold text-sm">Payment Status</h4>
                            <span className={clsx(
                                "px-2 py-0.5 rounded text-[10px] font-bold",
                                shipment.paymentStatus === 'paid' ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"
                            )}>
                                {shipment.paymentStatus.toUpperCase()}
                            </span>
                        </div>
                        <div className="text-2xl font-black text-white mb-2">{shipment.currency} {shipment.shippingCost}</div>
                        <p className="text-text-muted text-[10px] mb-6">Total shipping and handling fees</p>

                        {shipment.paymentProofPath && (
                            <div className="mb-4">
                                <label className="text-[10px] font-bold text-text-muted uppercase block mb-2">Proof of Payment</label>
                                <a href={`/${shipment.paymentProofPath}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 p-3 bg-surface border border-border rounded-lg text-secondary text-xs hover:border-secondary transition-all">
                                    <Upload size={14} /> View Uploaded Receipt
                                </a>
                            </div>
                        )}

                        <button className="w-full btn-gold py-3 text-xs">Verify & Mark Paid</button>
                    </div>

                    <div className="bg-indigo-500/10 border border-indigo-500/20 p-6 rounded-2xl">
                        <div className="flex items-center gap-3 mb-4">
                            <AlertTriangle className="text-indigo-500" size={20} />
                            <h4 className="text-white font-bold text-sm leading-none">Customs Clearance</h4>
                        </div>
                        <p className="text-text-muted text-[10px] mb-6 leading-relaxed">
                            Set a clearance fee if the shipment is held at customs. The client will see this in their tracking view.
                        </p>
                        <button className="w-full py-2 bg-indigo-500 text-white rounded-lg text-xs font-bold hover:bg-indigo-600 transition-all">
                            Add Customs Fee
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

function InfoBlock({ title, items }) {
    return (
        <div>
            <h4 className="text-secondary text-xs font-bold uppercase tracking-widest mb-4">{title}</h4>
            <div className="space-y-4">
                {items.map((item, idx) => (
                    <div key={idx} className="flex flex-col">
                        <span className="text-[10px] text-text-muted uppercase font-bold">{item.label}</span>
                        <span className="text-white text-sm">{item.value || 'N/A'}</span>
                    </div>
                ))}
            </div>
        </div>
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

function DetailRow({ label, value }) {
    return (
        <div className="flex justify-between items-center text-xs">
            <span className="text-text-muted">{label}</span>
            <span className="text-white font-medium">{value}</span>
        </div>
    );
}

export default ShipmentDetail;

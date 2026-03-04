import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import axios from 'axios'
import { Package, MapPin, Calendar, Clock, AlertTriangle, CheckCircle2, Circle, ArrowRight, Printer, Info } from 'lucide-react'
import { clsx } from 'clsx'

function TrackResult() {
    const { number } = useParams()
    const [shipment, setShipment] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const fetchShipment = async () => {
            try {
                setLoading(true)
                const res = await axios.get(`/api/track/${number}`)
                setShipment(res.data)
                setError(null)
            } catch (err) {
                setError('Tracking number not found. Please verify and try again.')
                setShipment(null)
            } finally {
                setLoading(false)
            }
        }

        if (number) fetchShipment()
    }, [number])

    if (loading) return (
        <div className="flex-grow flex items-center justify-center p-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-secondary" />
        </div>
    )

    if (error || !shipment) return (
        <div className="flex-grow flex flex-col items-center justify-center p-20 text-center">
            <AlertTriangle className="h-16 w-16 text-rose-500 mb-6" />
            <h2 className="text-3xl font-bold text-white mb-4">Shipment Not Found</h2>
            <p className="text-text-muted mb-8 max-w-md">{error}</p>
            <Link to="/" className="btn-gold">Back to Home</Link>
        </div>
    )

    const stages = [
        { id: 'order_received', label: 'Order Received' },
        { id: 'processing', label: 'Processing' },
        { id: 'departed_origin', label: 'Departed Origin' },
        { id: 'in_transit', label: 'In Transit' },
        { id: 'arrived_destination', label: 'Arrived Destination' },
        { id: 'customs_hold', label: 'Customs Hold' },
        { id: 'delivered', label: 'Delivered' },
    ]

    const currentIdx = stages.findIndex(s => s.id === shipment.currentStatus)

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
                <div>
                    <div className="flex items-center gap-3 mb-2">
                        <span className="text-text-muted text-sm uppercase tracking-widest font-medium">Tracking Number</span>
                        <span className="bg-surface border border-border px-3 py-1 rounded text-secondary font-mono font-bold">{shipment.trackingNumber}</span>
                    </div>
                    <h1 className="text-4xl font-bold text-white">
                        Status: <span className="text-secondary">{shipment.currentStatus.replace('_', ' ')}</span>
                    </h1>
                </div>
                <div className="flex gap-4">
                    <button onClick={() => window.print()} className="flex items-center gap-2 text-sm text-text-muted hover:text-white bg-surface px-4 py-2 rounded-lg border border-border transition-colors">
                        <Printer className="h-4 w-4" /> Print Labels
                    </button>
                </div>
            </div>

            {/* Clearance Fee Alert */}
            {shipment.clearanceFeeRequired && !shipment.clearanceFeePaid && (
                <div className="bg-rose-500/10 border border-rose-500/50 rounded-xl p-6 mb-12 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-start gap-4">
                        <div className="bg-rose-500 p-2 rounded-lg">
                            <AlertTriangle className="h-6 w-6 text-white" />
                        </div>
                        <div>
                            <h3 className="text-white font-bold text-lg mb-1">Customs Clearance Fee Required</h3>
                            <p className="text-rose-100 text-sm max-w-xl">
                                Your shipment is currently held at customs. A fee of <strong>{shipment.clearanceFee} {shipment.currency}</strong> must be paid to release the package for final delivery.
                            </p>
                        </div>
                    </div>
                    <button className="whitespace-nowrap bg-rose-500 hover:bg-rose-600 text-white px-6 py-3 rounded-lg font-bold transition-all">
                        Pay Clearance Fee
                    </button>
                </div>
            )}

            {/* Progress Bar */}
            <div className="glass-card rounded-2xl p-8 mb-12 shadow-2xl">
                <div className="relative flex justify-between items-center mb-8">
                    <div className="absolute top-1/2 left-0 right-0 h-1 bg-border -translate-y-1/2 z-0" />
                    <div
                        className="absolute top-1/2 left-0 h-1 bg-secondary -translate-y-1/2 z-0 transition-all duration-1000"
                        style={{ width: `${(currentIdx / (stages.length - 1)) * 100}%` }}
                    />

                    {stages.map((stage, idx) => (
                        <div key={stage.id} className="relative z-10 flex flex-col items-center">
                            <div className={clsx(
                                "h-8 w-8 rounded-full flex items-center justify-center border-2 transition-all duration-500",
                                idx <= currentIdx ? "bg-secondary border-secondary" : "bg-surface border-border",
                                idx === currentIdx && "animate-pulse ring-4 ring-secondary/20"
                            )}>
                                {idx < currentIdx ? <CheckCircle2 className="h-5 w-5 text-primary" /> : <Circle className={clsx("h-3 w-3", idx === currentIdx ? "fill-primary text-primary" : "text-border")} />}
                            </div>
                            <span className={clsx(
                                "absolute top-10 whitespace-nowrap text-[10px] uppercase font-bold tracking-wider",
                                idx <= currentIdx ? "text-secondary" : "text-text-muted"
                            )}>
                                {stage.label}
                            </span>
                        </div>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                <div className="lg:col-span-2 space-y-12">
                    {/* Tracking Highlights */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <HighlightCard icon={<MapPin />} label="Current Location" value={shipment.currentLocation} />
                        <HighlightCard icon={<Calendar />} label="Estimated Delivery" value={shipment.estimatedDelivery || 'TBA'} />
                        <HighlightCard icon={<Clock />} label="Shipping Type" value={shipment.shippingType.toUpperCase()} />
                    </div>

                    {/* Timeline */}
                    <div>
                        <h3 className="text-xl font-bold text-white mb-8 flex items-center gap-2">
                            <Clock className="h-5 w-5 text-secondary" /> Shipment Timeline
                        </h3>
                        <div className="relative border-l-2 border-border ml-4 space-y-10 pl-8">
                            {shipment.trackingHistory?.map((update, idx) => (
                                <div key={update.id} className="relative">
                                    <div className={clsx(
                                        "absolute -left-[41px] top-0 h-4 w-4 rounded-full border-2",
                                        idx === 0 ? "bg-secondary border-secondary animate-pulse" : "bg-background border-border"
                                    )} />
                                    <div className="flex flex-col md:flex-row justify-between gap-4 mb-2">
                                        <span className="text-white font-bold">{update.status.replace('_', ' ').toUpperCase()}</span>
                                        <span className="text-text-muted text-xs">{new Date(update.createdAt).toLocaleString()}</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-secondary text-sm mb-3">
                                        <MapPin className="h-4 w-4" /> {update.location}
                                    </div>
                                    <p className="text-text-muted text-sm leading-relaxed max-w-2xl bg-surface/50 p-4 rounded-lg border border-border/50">
                                        {update.description}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Sidebar Info */}
                <div className="space-y-8">
                    <DetailBlock title="Package Details">
                        <DetailItem label="Weight" value={`${shipment.weightKg} kg`} />
                        <DetailItem label="Dimensions" value={shipment.dimensions} />
                        <DetailItem label="Declared Value" value={`${shipment.declaredValue} ${shipment.currency}`} />
                        <DetailItem label="Package Content" value={shipment.packageDescription} />
                    </DetailBlock>

                    <DetailBlock title="Origin & Destination">
                        <div className="flex flex-col gap-6">
                            <div className="flex items-start gap-4">
                                <div className="bg-indigo-500/20 p-2 rounded-lg text-indigo-500"><MapPin className="h-5 w-5" /></div>
                                <div>
                                    <div className="text-[10px] uppercase text-text-muted font-bold tracking-widest mb-1">Origin</div>
                                    <div className="text-white font-medium">{shipment.senderCountry}</div>
                                </div>
                            </div>
                            <div className="h-10 border-l border-dashed border-border ml-4 flex items-center">
                                <ArrowRight className="h-4 w-4 text-border rotate-90" />
                            </div>
                            <div className="flex items-start gap-4">
                                <div className="bg-emerald-500/20 p-2 rounded-lg text-emerald-500"><MapPin className="h-5 w-5" /></div>
                                <div>
                                    <div className="text-[10px] uppercase text-text-muted font-bold tracking-widest mb-1">Destination</div>
                                    <div className="text-white font-medium">{shipment.receiverCountry}</div>
                                </div>
                            </div>
                        </div>
                    </DetailBlock>
                </div>
            </div>
        </div>
    )
}

function HighlightCard({ icon, label, value }) {
    return (
        <div className="glass-card p-6 rounded-xl flex items-center gap-4">
            <div className="text-secondary">{icon}</div>
            <div>
                <div className="text-[10px] uppercase text-text-muted font-bold tracking-widest leading-none mb-2">{label}</div>
                <div className="text-white font-bold">{value}</div>
            </div>
        </div>
    )
}

function DetailBlock({ title, children }) {
    return (
        <div className="bg-surface/50 border border-border rounded-xl p-6">
            <h3 className="text-white font-bold mb-6 flex items-center gap-2">
                <Info className="h-4 w-4 text-secondary" /> {title}
            </h3>
            {children}
        </div>
    )
}

function DetailItem({ label, value }) {
    return (
        <div className="flex justify-between items-center py-3 border-b border-border/50 last:border-0">
            <span className="text-text-muted text-sm">{label}</span>
            <span className="text-white text-sm font-medium">{value}</span>
        </div>
    )
}

export default TrackResult

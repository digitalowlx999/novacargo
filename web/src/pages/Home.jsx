import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Search, Ship, Plane, Truck, Globe, Clock, Shield, BarChart3, Star } from 'lucide-react'

function Home() {
    const [trackingNumber, setTrackingNumber] = useState('')
    const navigate = useNavigate()

    const handleTrack = (e) => {
        e.preventDefault()
        if (trackingNumber.trim()) {
            navigate(`/track/${trackingNumber.trim()}`)
        }
    }

    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative h-[90vh] flex items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent z-10" />
                    <img
                        src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80"
                        alt="Cargo Ship"
                        className="w-full h-full object-cover opacity-50"
                    />
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
                    <div className="max-w-3xl">
                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                            Global Shipping, <span className="text-secondary italic">Simplified.</span>
                        </h1>
                        <p className="text-xl text-text-muted mb-10 leading-relaxed max-w-2xl">
                            From air freight to sea transport, we move your world with precision and care.
                            Track your shipment in real-time or get an instant quote today.
                        </p>

                        <form onSubmit={handleTrack} className="flex flex-col sm:flex-row gap-4 max-w-2xl mb-12">
                            <div className="relative flex-grow">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-text-muted" />
                                <input
                                    type="text"
                                    placeholder="Enter Tracking Number (e.g. NC-2024-XXXX)"
                                    value={trackingNumber}
                                    onChange={(e) => setTrackingNumber(e.target.value)}
                                    className="w-full bg-surface border border-border text-white pl-12 pr-4 py-4 rounded-lg focus:outline-none focus:border-secondary transition-all font-mono"
                                />
                            </div>
                            <button type="submit" className="btn-gold py-4 px-8 flex items-center justify-center gap-2">
                                Track Shipment
                            </button>
                        </form>

                        <div className="flex flex-wrap gap-8">
                            <div className="flex items-center gap-2 text-text-muted">
                                <Plane className="h-5 w-5 text-secondary" />
                                <span className="text-sm font-medium">Air Freight</span>
                            </div>
                            <div className="flex items-center gap-2 text-text-muted">
                                <Ship className="h-5 w-5 text-secondary" />
                                <span className="text-sm font-medium">Sea Freight</span>
                            </div>
                            <div className="flex items-center gap-2 text-text-muted">
                                <Truck className="h-5 w-5 text-secondary" />
                                <span className="text-sm font-medium">Land Transport</span>
                            </div>
                            <div className="flex items-center gap-2 text-text-muted">
                                <Globe className="h-5 w-5 text-secondary" />
                                <span className="text-sm font-medium">50+ Countries</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section className="py-24 bg-surface/30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Our Premium Services</h2>
                        <p className="text-text-muted max-w-2xl mx-auto">
                            Tailored logistics solutions designed to meet the demands of global trade.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <ServiceCard
                            icon={<Plane className="h-8 w-8" />}
                            title="Air Freight"
                            desc="Express worldwide shipping for your time-sensitive cargo with door-to-door delivery."
                        />
                        <ServiceCard
                            icon={<Ship className="h-8 w-8" />}
                            title="Ocean Freight"
                            desc="Reliable and cost-effective shipping for large-scale cargo and international trade."
                        />
                        <ServiceCard
                            icon={<Truck className="h-8 w-8" />}
                            title="Land Transport"
                            desc="Comprehensive trucking solutions for cross-border and regional distribution."
                        />
                    </div>
                </div>
            </section>

            {/* Stats Bar */}
            <section className="py-16 border-y border-border">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        <StatItem value="10,000+" label="Shipments Delivered" />
                        <StatItem value="50+" label="Countries Served" />
                        <StatItem value="99%" label="On-Time Rate" />
                        <StatItem value="24/7" label="Global Support" />
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8">Why Industry Leaders Trust NovaCargo</h2>
                            <div className="space-y-6">
                                <FeatureItem
                                    icon={<Clock className="h-6 w-6" />}
                                    title="Real-Time Tracking"
                                    desc="Monitor your cargo's journey 24/7 with our precision tracking technology."
                                />
                                <FeatureItem
                                    icon={<Shield className="h-6 w-6" />}
                                    title="Secure Handling"
                                    desc="Advanced security protocols ensured at every stage of the shipment process."
                                />
                                <FeatureItem
                                    icon={<BarChart3 className="h-6 w-6" />}
                                    title="Competitive Rates"
                                    desc="Transparent pricing models tailored to balance cost and delivery speed."
                                />
                            </div>
                        </div>
                        <div className="relative">
                            <div className="absolute -inset-4 bg-secondary/10 blur-2xl rounded-full" />
                            <img
                                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80"
                                alt="Logistics Center"
                                className="relative rounded-2xl border border-border grayscale hover:grayscale-0 transition-all duration-700"
                            />
                        </div>
                    </div>
                </div>
            </section>
        </div>
    )
}

function ServiceCard({ icon, title, desc }) {
    return (
        <div className="glass-card p-8 rounded-2xl group">
            <div className="text-secondary mb-6 transform group-hover:-translate-y-1 transition-transform duration-300">
                {icon}
            </div>
            <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
            <p className="text-text-muted text-sm leading-relaxed mb-6">{desc}</p>
            <button className="text-secondary font-semibold text-sm hover:underline flex items-center gap-2">
                Learn More &rarr;
            </button>
        </div>
    )
}

function StatItem({ value, label }) {
    return (
        <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-secondary mb-2">{value}</div>
            <div className="text-sm text-text-muted uppercase tracking-wider">{label}</div>
        </div>
    )
}

function FeatureItem({ icon, title, desc }) {
    return (
        <div className="flex gap-4">
            <div className="bg-surface p-3 rounded-lg border border-border text-secondary h-fit">
                {icon}
            </div>
            <div>
                <h4 className="text-white font-bold mb-1">{title}</h4>
                <p className="text-text-muted text-sm leading-relaxed">{desc}</p>
            </div>
        </div>
    )
}

export default Home

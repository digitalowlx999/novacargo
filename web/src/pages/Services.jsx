import { Plane, Ship, Truck, Shield, Clock, Globe, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'

function Services() {
    return (
        <div className="flex flex-col">
            <section className="py-24 bg-surface/30 border-b border-border">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">Our <span className="text-secondary">Global</span> Solutions</h1>
                    <p className="text-text-muted max-w-2xl mx-auto text-lg leading-relaxed">
                        From emergency air freight to large-scale ocean transport, NovaCargo offers
                        a comprehensive suite of logistics services tailored for the modern world.
                    </p>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 space-y-32">
                <ServiceSection
                    title="Air Freight Services"
                    subtitle="Speed & Precision"
                    desc="Our air freight solutions are designed for time-sensitive shipments that require the fastest possible transit. With a global network of partner airlines, we ensure your cargo reaches its destination safely and on schedule."
                    features={['Express Door-to-Door Delivery', 'Real-time Flight Tracking', 'Specialized Handling for Fragile Goods', 'Customs Brokerage Included']}
                    image="https://images.unsplash.com/photo-1569154941061-e231b4725ef1?auto=format&fit=crop&q=80"
                    icon={<Plane className="h-6 w-6" />}
                />

                <ServiceSection
                    title="Ocean Freight Solutions"
                    subtitle="Capacity & Efficiency"
                    reversed
                    desc="For large-scale international trade, our ocean freight services provide the most cost-effective solution. We handle Full Container Load (FCL) and Less than Container Load (LCL) shipments across all major global shipping lanes."
                    features={['FCL & LCL Services', 'Port-to-Port & Door-to-Door', 'Oversized Cargo Handling', 'Multi-modal Integration']}
                    image="https://images.unsplash.com/photo-1494412519320-aa613dfb7738?auto=format&fit=crop&q=80"
                    icon={<Ship className="h-6 w-6" />}
                />

                <ServiceSection
                    title="Land Transport & Distribution"
                    subtitle="Reliability & Reach"
                    desc="Our extensive trucking network provides reliable surface transportation for regional and cross-border distribution. We specialize in temperature-controlled transport and last-mile delivery solutions."
                    features={['Full Truckload (FTL)', 'Temperature Controlled Units', 'Last-mile Local Delivery', 'Regional Distribution Centers']}
                    image="https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&q=80"
                    icon={<Truck className="h-6 w-6" />}
                />
            </div>

            <section className="bg-secondary/10 py-20 border-y border-secondary/20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h2 className="text-3xl font-bold text-white mb-6">Ready to Ship with the Best?</h2>
                    <p className="text-text-muted mb-10 max-w-xl mx-auto">
                        Experience the NovaCargo difference. Contact our experts for a personalized logistics plan today.
                    </p>
                    <div className="flex justify-center gap-4">
                        <Link to="/quote" className="btn-gold px-10">Get a Quote</Link>
                        <Link to="/contact" className="px-10 py-3 border border-border text-white rounded-lg hover:border-text-muted transition-colors">Contact Support</Link>
                    </div>
                </div>
            </section>
        </div>
    )
}

function ServiceSection({ title, subtitle, desc, features, image, icon, reversed = false }) {
    return (
        <div className={clsx("flex flex-col lg:flex-row items-center gap-16", reversed && "lg:flex-row-reverse")}>
            <div className="flex-1 space-y-8">
                <div className="flex items-center gap-3">
                    <div className="bg-secondary/20 p-2 rounded-lg text-secondary">{icon}</div>
                    <span className="text-secondary font-bold text-sm uppercase tracking-widest">{subtitle}</span>
                </div>
                <h2 className="text-3xl md:text-4xl font-bold text-white leading-tight">{title}</h2>
                <p className="text-text-muted leading-relaxed text-lg">{desc}</p>
                <ul className="space-y-4">
                    {features.map((f, i) => (
                        <li key={i} className="flex items-center gap-3 text-white/90">
                            <CheckCircle2 className="h-5 w-5 text-secondary" />
                            <span>{f}</span>
                        </li>
                    ))}
                </ul>
                <Link to="/quote" className="inline-flex items-center gap-2 text-secondary font-bold hover:underline group">
                    Request a Quote for this Service <ArrowRight className="h-4 w-4 transform group-hover:translate-x-2 transition-transform" />
                </Link>
            </div>
            <div className="flex-1 w-full">
                <div className="relative">
                    <div className="absolute -inset-4 bg-secondary/10 blur-3xl rounded-full" />
                    <img src={image} alt={title} className="relative rounded-2xl border border-border shadow-2xl grayscale hover:grayscale-0 transition-all duration-1000" />
                </div>
            </div>
        </div>
    )
}

function CheckCircle2({ className }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
            <path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z" /><path d="m9 12 2 2 4-4" />
        </svg>
    )
}

export default Services

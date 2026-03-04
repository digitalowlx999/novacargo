import { Shield, Globe, Users, Trophy, Target, Heart } from 'lucide-react'

function About() {
    return (
        <div className="flex flex-col">
            <section className="relative h-[60vh] flex items-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-background/80 z-10" />
                    <img
                        src="https://images.unsplash.com/photo-1497366754035-7c702683ac82?auto=format&fit=crop&q=80"
                        alt="Office"
                        className="w-full h-full object-cover"
                    />
                </div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 text-center w-full">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">About <span className="text-secondary">NovaCargo</span></h1>
                    <p className="text-xl text-text-muted max-w-3xl mx-auto leading-relaxed">
                        Redefining global logistics through innovation, reliability, and an unwavering commitment to our clients' success.
                    </p>
                </div>
            </section>

            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
                        <div className="space-y-6">
                            <h2 className="text-3xl font-bold text-white">Our Story & <span className="text-secondary">Legacy</span></h2>
                            <p className="text-text-muted leading-relaxed">
                                Founded with the vision of bridging gaps in the global marketplace, NovaCargo International
                                has grown from a local courier service into a worldwide logistics powerhouse. For over
                                two decades, we've navigated the complexities of international trade to deliver excellence.
                            </p>
                            <p className="text-text-muted leading-relaxed">
                                Today, we operate across 50+ countries, managing a fleet of aircraft, vessels, and
                                vehicles that move thousands of shipments daily. Our success is built on the trust
                                of our clients and the dedication of our global team.
                            </p>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="aspect-square rounded-2xl overflow-hidden grayscale hover:grayscale-0 transition-all duration-700">
                                <img src="https://images.unsplash.com/photo-1570649232961-29c3b05c935d?auto=format&fit=crop&q=80" alt="Team" className="w-full h-full object-cover" />
                            </div>
                            <div className="aspect-square rounded-2xl overflow-hidden mt-8 grayscale hover:grayscale-0 transition-all duration-700">
                                <img src="https://images.unsplash.com/photo-1542744094-24638eff58bb?auto=format&fit=crop&q=80" alt="Process" className="w-full h-full object-cover" />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <section className="py-24 bg-surface/30 border-y border-border">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-white mb-4">Our Core Values</h2>
                        <p className="text-text-muted">The principles that guide every shipment and every interaction.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <ValueCard icon={<Shield className="text-secondary h-8 w-8" />} title="Security First" desc="We maintain the highest security standards to ensure your cargo is protected at every turn." />
                        <ValueCard icon={<Users className="text-secondary h-8 w-8" />} title="Client Obsessed" desc="Our solutions are built around your needs, providing personalized care for every shipment." />
                        <ValueCard icon={<Trophy className="text-secondary h-8 w-8" />} title="Operational Excellence" desc="We strive for perfection in every process, from booking to final delivery." />
                    </div>
                </div>
            </section>

            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <div className="max-w-3xl mx-auto space-y-12">
                        <div className="inline-flex items-center justify-center p-3 bg-secondary/20 rounded-2xl">
                            <Heart className="h-8 w-8 text-secondary" />
                        </div>
                        <h2 className="text-4xl font-bold text-white leading-tight">Driven by Purpose, Powered by Logistics</h2>
                        <p className="text-text-muted text-lg leading-relaxed">
                            Our mission is to empower global commerce by providing seamless, sustainable, and
                            efficient logistics solutions that exceed expectations and inspire confidence.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    )
}

function ValueCard({ icon, title, desc }) {
    return (
        <div className="glass-card p-10 rounded-2xl text-center">
            <div className="flex justify-center mb-6">{icon}</div>
            <h3 className="text-xl font-bold text-white mb-4">{title}</h3>
            <p className="text-text-muted text-sm leading-relaxed">{desc}</p>
        </div>
    )
}

export default About

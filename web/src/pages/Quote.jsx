import { useState } from 'react'
import axios from 'axios'
import { Send, Package, MapPin, Plane, Ship, Truck, Info, CheckCircle2 } from 'lucide-react'
import { clsx } from 'clsx'

function Quote() {
    const [formData, setFormData] = useState({
        fullName: '', email: '', phone: '',
        originCountry: '', destinationCountry: '',
        shippingType: 'air', estimatedWeight: '',
        packageDescription: '', additionalNotes: '',
        website: '' // Honeypot
    })
    const [submitted, setSubmitted] = useState(false)
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (formData.website) return // Honeypot triggered

        setLoading(true)
        try {
            await axios.post('/api/quote', formData)
            setSubmitted(true)
            window.scrollTo(0, 0)
        } catch (err) {
            alert('Failed to submit quote. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    if (submitted) return (
        <div className="max-w-3xl mx-auto px-4 py-24 text-center">
            <div className="inline-flex items-center justify-center p-4 bg-emerald-500/20 rounded-full mb-8">
                <CheckCircle2 className="h-12 w-12 text-emerald-500" />
            </div>
            <h1 className="text-4xl font-bold text-white mb-4">Quote Request Received</h1>
            <p className="text-text-muted text-lg mb-10">
                Thank you for choosing NovaCargo. Our logistics experts are reviewing your request
                and will contact you within 24 hours with a personalized shipping plan.
            </p>
            <button onClick={() => setSubmitted(false)} className="btn-gold">Request Another Quote</button>
        </div>
    )

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
                <div>
                    <h1 className="text-4xl font-bold text-white mb-6">Request a <span className="text-secondary">Free Quote</span></h1>
                    <p className="text-text-muted mb-12">
                        Provide us with your shipment details and our team will provide you with the most efficient
                        and cost-effective shipping solution.
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <input type="text" name="website" value={formData.website} onChange={(e) => setFormData({ ...formData, website: e.target.value })} className="hidden" />

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormGroup label="Full Name">
                                <input required type="text" value={formData.fullName} onChange={(e) => setFormData({ ...formData, fullName: e.target.value })} className="form-input" placeholder="John Doe" />
                            </FormGroup>
                            <FormGroup label="Email Address">
                                <input required type="email" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="form-input" placeholder="john@example.com" />
                            </FormGroup>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <FormGroup label="Origin Country">
                                <input required type="text" value={formData.originCountry} onChange={(e) => setFormData({ ...formData, originCountry: e.target.value })} className="form-input" placeholder="e.g. United States" />
                            </FormGroup>
                            <FormGroup label="Destination Country">
                                <input required type="text" value={formData.destinationCountry} onChange={(e) => setFormData({ ...formData, destinationCountry: e.target.value })} className="form-input" placeholder="e.g. United Kingdom" />
                            </FormGroup>
                        </div>

                        <FormGroup label="Shipping Type">
                            <div className="grid grid-cols-3 gap-4">
                                <TypeCard active={formData.shippingType === 'air'} onClick={() => setFormData({ ...formData, shippingType: 'air' })} icon={<Plane />} label="Air" />
                                <TypeCard active={formData.shippingType === 'sea'} onClick={() => setFormData({ ...formData, shippingType: 'sea' })} icon={<Ship />} label="Sea" />
                                <TypeCard active={formData.shippingType === 'land'} onClick={() => setFormData({ ...formData, shippingType: 'land' })} icon={<Truck />} label="Land" />
                            </div>
                        </FormGroup>

                        <FormGroup label="Estimated Weight (kg)">
                            <input type="text" value={formData.estimatedWeight} onChange={(e) => setFormData({ ...formData, estimatedWeight: e.target.value })} className="form-input" placeholder="e.g. 50kg" />
                        </FormGroup>

                        <FormGroup label="Package Description">
                            <textarea required rows="3" value={formData.packageDescription} onChange={(e) => setFormData({ ...formData, packageDescription: e.target.value })} className="form-input" placeholder="What are you shipping?"></textarea>
                        </FormGroup>

                        <button type="submit" disabled={loading} className="w-full btn-gold py-4 flex items-center justify-center gap-2">
                            {loading ? 'Processing...' : <><Send className="h-5 w-5" /> Submit Request</>}
                        </button>
                    </form>
                </div>

                <div className="space-y-8">
                    <div className="glass-card p-8 rounded-2xl">
                        <h3 className="text-xl font-bold text-white mb-6">Why Get a Quote?</h3>
                        <div className="space-y-6">
                            <InfoItem icon={<Clock className="text-secondary" />} title="Fast Response" desc="Get your personalized quote within 24 working hours." />
                            <InfoItem icon={<Shield className="text-secondary" />} title="Expert Advice" desc="Our team suggests the best route and transport mode." />
                            <InfoItem icon={<Globe className="text-secondary" />} title="Global Coverage" desc="Quotes available for over 50 countries worldwide." />
                        </div>
                    </div>

                    <div className="bg-secondary/10 border border-secondary/20 p-8 rounded-2xl">
                        <h3 className="text-lg font-bold text-secondary mb-4">Need Urgent Help?</h3>
                        <p className="text-text-muted text-sm mb-6">
                            For time-critical shipments or specialized cargo, contact our 24/7 priority support line.
                        </p>
                        <div className="text-white font-bold">+1 (800) 000-0000</div>
                    </div>
                </div>
            </div>
        </div>
    )
}

function FormGroup({ label, children }) {
    return (
        <div className="flex flex-col gap-2">
            <label className="text-xs font-bold text-text-muted uppercase tracking-wider">{label}</label>
            {children}
        </div>
    )
}

function TypeCard({ active, onClick, icon, label }) {
    return (
        <div
            onClick={onClick}
            className={clsx(
                "cursor-pointer p-4 rounded-xl border flex flex-col items-center gap-2 transition-all",
                active ? "bg-secondary/10 border-secondary text-secondary" : "bg-surface border-border text-text-muted hover:border-text-muted"
            )}
        >
            {icon}
            <span className="text-xs font-bold uppercase">{label}</span>
        </div>
    )
}

function InfoItem({ icon, title, desc }) {
    return (
        <div className="flex gap-4">
            <div className="mt-1">{icon}</div>
            <div>
                <h4 className="text-white font-bold text-sm mb-1">{title}</h4>
                <p className="text-text-muted text-xs leading-relaxed">{desc}</p>
            </div>
        </div>
    )
}

export default Quote

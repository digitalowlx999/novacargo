import { useState } from 'react'
import axios from 'axios'
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react'

function Contact() {
    const [formData, setFormData] = useState({
        name: '', email: '', phone: '',
        subject: '', message: '', website: ''
    })
    const [submitted, setSubmitted] = useState(false)
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e) => {
        e.preventDefault()
        if (formData.website) return

        setLoading(true)
        try {
            await axios.post('/api/contact', formData)
            setSubmitted(true)
        } catch (err) {
            alert('Failed to send message. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
            <div className="text-center mb-20">
                <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">Get in <span className="text-secondary">Touch</span></h1>
                <p className="text-text-muted max-w-2xl mx-auto">
                    Have questions about our services or need support with a shipment? Our global team is here to help.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
                <div className="lg:col-span-1 space-y-8">
                    <ContactInfoCard icon={<Mail className="text-secondary" />} title="Email Us" value="support@novacargo.com" subValue="24/7 Support Response" />
                    <ContactInfoCard icon={<Phone className="text-secondary" />} title="Call Us" value="+1 (800) 000-0000" subValue="Mon-Fri, 9am - 6pm EST" />
                    <ContactInfoCard icon={<MapPin className="text-secondary" />} title="Our Office" value="123 Cargo Lane" subValue="Logistics City, Global Hub" />
                </div>

                <div className="lg:col-span-2">
                    {submitted ? (
                        <div className="glass-card p-12 rounded-2xl text-center">
                            <CheckCircle2 className="h-16 w-16 text-emerald-500 mx-auto mb-6" />
                            <h2 className="text-2xl font-bold text-white mb-4">Message Sent Successfully</h2>
                            <p className="text-text-muted mb-8">We've received your message and will get back to you shortly.</p>
                            <button onClick={() => setSubmitted(false)} className="btn-gold">Send Another Message</button>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="glass-card p-8 md:p-12 rounded-2xl space-y-6">
                            <input type="text" name="website" value={formData.website} onChange={(e) => setFormData({ ...formData, website: e.target.value })} className="hidden" />

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <input required type="text" placeholder="Your Name" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="form-input" />
                                <input required type="email" placeholder="Email Address" value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })} className="form-input" />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <input type="text" placeholder="Phone Number" value={formData.phone} onChange={(e) => setFormData({ ...formData, phone: e.target.value })} className="form-input" />
                                <input required type="text" placeholder="Subject" value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })} className="form-input" />
                            </div>

                            <textarea required rows="6" placeholder="Your Message" value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} className="form-input"></textarea>

                            <button type="submit" disabled={loading} className="btn-gold w-full flex items-center justify-center gap-2">
                                {loading ? 'Sending...' : <><Send className="h-5 w-5" /> Send Message</>}
                            </button>
                        </form>
                    )}
                </div>
            </div>
        </div>
    )
}

function ContactInfoCard({ icon, title, value, subValue }) {
    return (
        <div className="glass-card p-8 rounded-2xl flex items-start gap-5">
            <div className="bg-surface p-4 rounded-xl border border-border">
                {icon}
            </div>
            <div>
                <h4 className="text-text-muted text-xs font-bold uppercase tracking-widest mb-1">{title}</h4>
                <div className="text-white font-bold text-lg mb-1">{value}</div>
                <div className="text-text-muted text-xs">{subValue}</div>
            </div>
        </div>
    )
}

export default Contact

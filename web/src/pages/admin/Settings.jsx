import { useState, useEffect } from 'react';
import axios from 'axios';
import {
    Settings as SettingsIcon, Globe, Mail,
    Lock, Shield, Save, RefreshCw
} from 'lucide-react';

function Settings() {
    const [settings, setSettings] = useState({
        site_name: 'NovaCargo International',
        site_tagline: 'Premium Global Logistics',
        contact_email: 'support@novacargo.com',
        contact_phone: '+1 (800) 000-0000',
        currency: 'USD'
    });
    const [loading, setLoading] = useState(false);

    const handleSave = async (e) => {
        e.preventDefault();
        setLoading(true);
        // Implement save logic here
        setTimeout(() => setLoading(false), 1000);
    };

    return (
        <div className="max-w-4xl space-y-8">
            <div>
                <h1 className="text-2xl font-bold text-white mb-1">System Settings</h1>
                <p className="text-text-muted text-sm">Configure global application parameters and preferences</p>
            </div>

            <form onSubmit={handleSave} className="space-y-6">
                <div className="glass-card p-8 rounded-2xl space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <FormGroup label="Site Institutional Name">
                            <input type="text" className="form-input" value={settings.site_name} onChange={(e) => setSettings({ ...settings, site_name: e.target.value })} />
                        </FormGroup>
                        <FormGroup label="Site Tagline">
                            <input type="text" className="form-input" value={settings.site_tagline} onChange={(e) => setSettings({ ...settings, site_tagline: e.target.value })} />
                        </FormGroup>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <FormGroup label="Admin Notification Email">
                            <input type="email" className="form-input" value={settings.contact_email} onChange={(e) => setSettings({ ...settings, contact_email: e.target.value })} />
                        </FormGroup>
                        <FormGroup label="System Currency">
                            <input type="text" className="form-input" value={settings.currency} onChange={(e) => setSettings({ ...settings, currency: e.target.value })} />
                        </FormGroup>
                    </div>
                </div>

                <div className="flex justify-end">
                    <button type="submit" disabled={loading} className="btn-gold px-12 flex items-center gap-2">
                        {loading ? <RefreshCw className="animate-spin" size={18} /> : <Save size={18} />}
                        Save Global Changes
                    </button>
                </div>
            </form>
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

export default Settings;

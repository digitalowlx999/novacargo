import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import TrackResult from './pages/TrackResult'
import Quote from './pages/Quote'
import Services from './pages/Services'
import About from './pages/About'
import Contact from './pages/Contact'
import Navbar from './components/Navbar'
import Footer from './components/Footer'

import AdminLogin from './pages/admin/Login'
import AdminLayout from './components/admin/AdminLayout'
import Dashboard from './pages/admin/Dashboard'
import Shipments from './pages/admin/Shipments'
import ShipmentDetail from './pages/admin/ShipmentDetail'
import Payments from './pages/admin/Payments'
import Quotes from './pages/admin/Quotes'
import Settings from './pages/admin/Settings'
import Messages from './pages/admin/Messages'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
    return (
        <div className="min-h-screen flex flex-col">
            <Routes>
                {/* Public Routes */}
                <Route path="/" element={<><Navbar /><Home /><Footer /></>} />
                <Route path="/track/:number" element={<><Navbar /><TrackResult /><Footer /></>} />
                <Route path="/quote" element={<><Navbar /><Quote /><Footer /></>} />
                <Route path="/services" element={<><Navbar /><Services /><Footer /></>} />
                <Route path="/about" element={<><Navbar /><About /><Footer /></>} />
                <Route path="/contact" element={<><Navbar /><Contact /><Footer /></>} />

                {/* Admin Login */}
                <Route path="/admin/login" element={<AdminLogin />} />

                {/* Protected Admin Routes */}
                <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
                    <Route index element={<Dashboard />} />
                    <Route path="shipments" element={<Shipments />} />
                    <Route path="shipments/:id" element={<ShipmentDetail />} />
                    <Route path="payments" element={<Payments />} />
                    <Route path="quotes" element={<Quotes />} />
                    <Route path="settings" element={<Settings />} />
                    <Route path="messages" element={<Messages />} />
                </Route>
            </Routes>
        </div>
    )
}

export default App

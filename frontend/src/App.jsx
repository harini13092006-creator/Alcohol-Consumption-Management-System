import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';

import Landing from './pages/Landing';
import Login from './pages/Login';
import Register from './pages/Register';
import BuyerRegister from './pages/BuyerRegister';
import SellerRegister from './pages/SellerRegister';

import BuyerDashboard from './pages/buyer/Dashboard';
import BuyerQRCode from './pages/buyer/QRCode';
import PurchaseHistory from './pages/buyer/History';
import BuyerNotifications from './pages/buyer/Notifications';
import BuyerProfile from './pages/buyer/Profile';

import SellerDashboard from './pages/seller/Dashboard';
import NewPurchase from './pages/seller/NewPurchase';
import SellerTransactions from './pages/seller/Transactions';
import SellerNotifications from './pages/seller/Notifications';
import SellerProfile from './pages/seller/Profile';

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster
          position="top-center"
          toastOptions={{
            duration: 3500,
            style: { borderRadius: '12px', fontSize: '14px' },
            success: { style: { background: '#E8F5E9', color: '#1B5E20', border: '1px solid #A5D6A7' } },
            error: { style: { background: '#FFEBEE', color: '#C62828', border: '1px solid #FFCDD2' } },
          }}
        />
        <Routes>
          {/* Public */}
          <Route path="/" element={<Landing />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/register/buyer" element={<BuyerRegister />} />
          <Route path="/register/seller" element={<SellerRegister />} />

          {/* Buyer */}
          <Route path="/buyer/dashboard" element={<ProtectedRoute role="buyer"><BuyerDashboard /></ProtectedRoute>} />
          <Route path="/buyer/qr" element={<ProtectedRoute role="buyer"><BuyerQRCode /></ProtectedRoute>} />
          <Route path="/buyer/history" element={<ProtectedRoute role="buyer"><PurchaseHistory /></ProtectedRoute>} />
          <Route path="/buyer/notifications" element={<ProtectedRoute role="buyer"><BuyerNotifications /></ProtectedRoute>} />
          <Route path="/buyer/profile" element={<ProtectedRoute role="buyer"><BuyerProfile /></ProtectedRoute>} />

          {/* Seller */}
          <Route path="/seller/dashboard" element={<ProtectedRoute role="seller"><SellerDashboard /></ProtectedRoute>} />
          <Route path="/seller/new-purchase" element={<ProtectedRoute role="seller"><NewPurchase /></ProtectedRoute>} />
          <Route path="/seller/transactions" element={<ProtectedRoute role="seller"><SellerTransactions /></ProtectedRoute>} />
          <Route path="/seller/notifications" element={<ProtectedRoute role="seller"><SellerNotifications /></ProtectedRoute>} />
          <Route path="/seller/profile" element={<ProtectedRoute role="seller"><SellerProfile /></ProtectedRoute>} />

          {/* Fallback */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

import axios from 'axios';

const api = axios.create({
  baseURL: '/api/v1',
  headers: { 'Content-Type': 'application/json' },
});

// Attach JWT token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('access_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auto-refresh on 401
api.interceptors.response.use(
  (res) => res,
  async (err) => {
    const original = err.config;
    if (err.response?.status === 401 && !original._retry) {
      original._retry = true;
      try {
        const refresh = localStorage.getItem('refresh_token');
        const { data } = await axios.post('/api/v1/auth/token/refresh/', { refresh });
        localStorage.setItem('access_token', data.access);
        original.headers.Authorization = `Bearer ${data.access}`;
        return api(original);
      } catch {
        localStorage.clear();
        window.location.href = '/login';
      }
    }
    return Promise.reject(err);
  }
);

// Auth
// debug:true only in development — backend returns the OTP code in debug mode
export const sendOTP = (phone) =>
  api.post('/auth/otp/send/', { phone, ...(import.meta.env.DEV ? { debug: true } : {}) });
export const verifyOTP = (phone, otp, role) => api.post('/auth/otp/verify/', { phone, otp, role });
export const loginPassword = (identifier, password, role) =>
  api.post('/auth/login/', { identifier, password, role });
export const registerBuyer = (data) => api.post('/auth/register/buyer/', data);
export const registerSeller = (data) => api.post('/auth/register/seller/', data);
export const getMe = () => api.get('/auth/me/');

// Buyer
export const getBuyerDashboard = () => api.get('/buyers/dashboard/');
export const getBuyerProfile = () => api.get('/buyers/profile/');
export const verifyAadhaar = (data) => api.post('/buyers/aadhaar/verify/', data);
export const refreshQR = () => api.post('/buyers/qr/refresh/');
export const getPurchaseHistory = () => api.get('/purchases/history/');

// Seller
export const getSellerDashboard = () => api.get('/sellers/dashboard/');
export const getSellerProfile = () => api.get('/sellers/profile/');

// Calculate: expects { volume_ml, alcohol_percent, quantity }
// Returns: { units_per_item, total_units }
export const calculateUnits = (data) => api.post('/purchases/calculate/', data);

// Create purchase: expects { buyer_qr_token, category, brand, volume_ml, alcohol_percent, quantity, amount, approve }
// Returns PurchaseSerializer: { id, buyer_name, shop_name, category, brand, volume_ml, alcohol_percent, quantity, alcohol_units, amount, status, status_color, created_at }
export const createPurchase = (data) => api.post('/purchases/create/', data);
export const getTransactions = () => api.get('/purchases/transactions/');

// Notifications
export const getNotifications = () => api.get('/notifications/');
export const markNotificationRead = (pk) => api.post(`/notifications/${pk}/read/`);

export default api;

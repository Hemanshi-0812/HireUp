import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:5001/api',
    withCredentials: true // Important for sending/receiving HTTP-only cookies
});

// Helper functions for storage
const getUserFromStorage = () => {
    const userStr = localStorage.getItem('user') || sessionStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
};

const updateUserInStorage = (newToken) => {
    const userStr = localStorage.getItem('user');
    if (userStr) {
        const user = JSON.parse(userStr);
        user.token = newToken;
        localStorage.setItem('user', JSON.stringify(user));
    } else {
        const sessionUserStr = sessionStorage.getItem('user');
        if (sessionUserStr) {
            const user = JSON.parse(sessionUserStr);
            user.token = newToken;
            sessionStorage.setItem('user', JSON.stringify(user));
        }
    }
};

const clearStorage = () => {
    localStorage.removeItem('user');
    sessionStorage.removeItem('user');
};

// Request interceptor to add token
api.interceptors.request.use(
    (config) => {
        const user = getUserFromStorage();
        if (user && user.token) {
            config.headers.Authorization = `Bearer ${user.token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response interceptor to handle token refresh
api.interceptors.response.use(
    (response) => response,
    async (error) => {
        const originalRequest = error.config;
        
        // If error is 401 (Unauthorized) and we haven't retried yet
        if (error.response?.status === 401 && !originalRequest._retry) {
            originalRequest._retry = true;
            
            try {
                // Attempt to refresh token using HTTP-only cookie
                const res = await axios.post('http://localhost:5001/api/auth/refresh', {}, {
                    withCredentials: true
                });
                
                const newToken = res.data.token;
                
                // Update local/session storage
                updateUserInStorage(newToken);
                
                // Retry original request with new token
                originalRequest.headers.Authorization = `Bearer ${newToken}`;
                return api(originalRequest);
            } catch (refreshError) {
                // If refresh fails (e.g. refresh token expired), clear storage and redirect to login
                console.error("Session expired, please login again.", refreshError);
                clearStorage();
                window.location.href = '/login';
                return Promise.reject(refreshError);
            }
        }
        return Promise.reject(error);
    }
);

export default api;

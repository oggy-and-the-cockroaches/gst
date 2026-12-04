import {
    DEMO_PROFILE,
    DEMO_DASHBOARD_STATS,
    DEMO_RECENT_ACTIVITY,
    DEMO_VENDOR_RISKS,
    DEMO_ANALYTICS,
    DEMO_GRAPH,
    DEMO_CYCLES,
} from './demo-data.js';

// ── API Base URL Configuration ─────────────────────────────────────────
function getApiBase() {
    const host = window.location.hostname;
    if (host === 'localhost' || host === '127.0.0.1' || host === '0.0.0.0') {
        return '/api';
    }
    const tunnelUrl = sessionStorage.getItem('backend_url') || window.BACKEND_URL || '';
    if (tunnelUrl) {
        return tunnelUrl.replace(/\/$/, '') + '/api';
    }
    return '/api';
}

export const API_BASE = getApiBase();

export function isDemoMode() {
    return sessionStorage.getItem('demo_mode') === 'true';
}

export function enableDemoMode() {
    sessionStorage.setItem('demo_mode', 'true');
    // Create a lightweight unsigned demo token so getUser() works seamlessly
    const header = btoa(JSON.stringify({ alg: 'none', typ: 'JWT' }));
    const payload = btoa(JSON.stringify({
        sub: DEMO_PROFILE.id,
        email: DEMO_PROFILE.email,
        name: DEMO_PROFILE.name,
        role: DEMO_PROFILE.role,
        exp: Math.floor(Date.now() / 1000) + 86400,
    }));
    sessionStorage.setItem('auth_token', `${header}.${payload}.demo`);
}

export function disableDemoMode() {
    sessionStorage.removeItem('demo_mode');
}

// ── High Security Session Management ───────────────────────────────────

// 1. High Security sessionStorage management (Fixes Cross-Domain Cookie Blocking)
export async function getToken() {
    return sessionStorage.getItem('auth_token');
}

export async function getUser() {
    const token = await getToken();
    if (!token) return null;

    try {
        const parts = token.split('.');
        const payload = JSON.parse(atob(parts[1]));

        if (payload.exp && (payload.exp * 1000) < Date.now()) {
            api.logout();
            return null;
        }
        return payload;
    } catch (e) {
        api.logout();
        return null;
    }
}

export async function requireAuth() {
    const user = await getUser();
    if (!user) {
        api.logout(); // Redirects normally
        return false;
    }
    return true;
}

// 2. Auto-Logout on Inactivity (10 Minutes, skipped in Demo Mode)
let inactivityTimer;
const resetInactivityTimer = () => {
    clearTimeout(inactivityTimer);
    inactivityTimer = setTimeout(() => {
        if (isDemoMode()) return;
        console.warn('High security: Logging out due to inactivity');
        api.logout();
    }, 10 * 60 * 1000); // 10 minutes
};

// Listen for interactions to reset idle timer
if (typeof window !== 'undefined') {
    ['mousedown', 'keydown', 'scroll', 'touchstart'].forEach(evt =>
        window.addEventListener(evt, resetInactivityTimer, { passive: true })
    );
    resetInactivityTimer();
}

function getDemoResponse(method, path) {
    if (path === '/dashboard/stats') return DEMO_DASHBOARD_STATS;
    if (path === '/dashboard/recent-activity') return DEMO_RECENT_ACTIVITY;
    if (path === '/dashboard/vendor-risks') return DEMO_VENDOR_RISKS;
    if (path === '/analytics/detailed') return DEMO_ANALYTICS;
    if (path === '/settings') return { notifications: true, auto_scan: true, risk_threshold: 70 };
    if (path === '/user/profile') return DEMO_PROFILE;
    if (path === '/graph/user' || path === '/graph/admin') return DEMO_GRAPH;
    if (path.startsWith('/graph/node/')) {
        const gstin = path.split('/').pop();
        return DEMO_GRAPH.nodes.find(n => n.id === gstin) || { id: gstin, label: gstin, type: 'vendor', risk: 50 };
    }
    if (path.startsWith('/fraud/entity/')) {
        const gstin = path.split('/').pop();
        return DEMO_VENDOR_RISKS.find(v => v.gstin === gstin) || { gstin, risk_score: 45, status: 'Reviewed' };
    }
    if (path === '/fraud/cycles') return DEMO_CYCLES;
    if (path === '/fraud/db-scan') return { status: 'completed', scanned: 1428, anomalies: 162, cycles: 1 };
    if (path === '/invoices/upload') return { status: 'success', message: 'Demo invoice processed', matched: true };
    return { ok: true };
}

async function request(method, path, body) {
    if (isDemoMode()) {
        return getDemoResponse(method, path);
    }

    const token = await getToken();
    const isFormData = body instanceof FormData;

    const opts = {
        method,
        headers: {
            ...(token ? { 'Authorization': `Bearer ${token}` } : {})
        }
    };

    if (!isFormData) {
        opts.headers['Content-Type'] = 'application/json';
        if (body) opts.body = JSON.stringify(body);
    } else {
        opts.body = body;
    }

    try {
        const res = await fetch(`${API_BASE}${path}`, opts);
        if (res.status === 401) {
            api.logout(); // Immediate logout on unauthorized
        }
        if (!res.ok) {
            const errData = await res.json().catch(() => ({}));
            throw new Error(errData.detail || 'Request failed');
        }
        return await res.json();
    } catch (error) {
        console.error(`Request failed for ${path}`, error);
        throw error;
    }
}

export const api = {
    login: async (email, password) => {
        const data = await request('POST', '/auth/login', { email, password });
        if (data.access_token) {
            sessionStorage.setItem('auth_token', data.access_token);
        }
        return data; // Might have otp_required: true
    },
    verifyOtp: async (email, otp) => {
        const data = await request('POST', '/auth/verify-otp', { email, otp });
        if (data.access_token) {
            sessionStorage.setItem('auth_token', data.access_token);
        }
        return data;
    },
    register: async (payload) => {
        const data = await request('POST', '/auth/register', payload);
        if (data.access_token) {
            sessionStorage.setItem('auth_token', data.access_token);
        }
        return data;
    },
    uploadInvoice: async (formData) => {
        return await request('POST', '/invoices/upload', formData);
    },
    logout: async () => {
        const wasDemo = isDemoMode();
        sessionStorage.removeItem('auth_token');
        disableDemoMode();
        if (!wasDemo) {
            try { await request('POST', '/auth/logout'); } catch (e) { }
        }
        if (window.location.pathname !== '/index.html' && window.location.pathname !== '/') {
            window.location.href = 'index.html';
        }
    },
    getDashboardStats: () => request('GET', '/dashboard/stats'),
    getRecentActivity: () => request('GET', '/dashboard/recent-activity'),
    getVendorRisks: () => request('GET', '/dashboard/vendor-risks'),
    getAnalytics: () => request('GET', '/analytics/detailed'),
    getSettings: () => request('GET', '/settings'),
    getProfile: () => request('GET', '/user/profile'),
    updateProfile: (data) => request('PATCH', '/user/profile', data),

    // Knowledge Graph APIs
    getUserGraph: () => request('GET', '/graph/user'),
    getAdminGraph: () => request('GET', '/graph/admin'),
    getGraphNode: (gstin) => request('GET', `/graph/node/${gstin}`),

    // Fraud Intelligence APIs
    getEntityRisk: (gstin) => request('GET', `/fraud/entity/${gstin}`),
    getCycles: () => request('GET', '/fraud/cycles'),
    runDbScan: () => request('GET', '/fraud/db-scan'),
};

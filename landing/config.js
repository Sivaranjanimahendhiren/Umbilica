// UMBILICA Configuration & API Keys
const CONFIG = {
    // Google Generative AI (Gemini)
    GOOGLE_API_KEY: 'AIzaSyD6W62ZunbWNcViSdHHvxowH6hS1c9Fs3w',
    
    // API Endpoints
    API_BASE: 'http://127.0.0.1:3003',
    
    // Database (using localStorage for now - can switch to backend)
    USE_LOCALHOST_DB: true,
    
    // AI Models
    AI_MODELS: {
        PREGNANCY_RISK: '/api/predict/pregnancy-risk',
        MATERNAL_RISK: '/api/predict/maternal-risk',
        SEPSIS_RISK: '/api/predict/sepsis-risk',
        FETAL_GROWTH: '/api/predict/fetal-growth',
        POSTPARTUM_RISK: '/api/predict/postpartum-risk'
    },
    
    // Chat Configuration
    CHAT_MODEL: 'gemini-pro',
    CHAT_MAX_TOKENS: 1000,
    
    // Theme
    THEME: {
        PRIMARY_PINK: '#ff6b9d',
        LIGHT_PINK: '#ffc0d9',
        LIGHTER_PINK: '#ffe8f0',
        WHITE: '#ffffff',
        DARK_GRAY: '#2c3e50'
    }
};

// Initialize Generative AI
async function initializeAI() {
    if (window.google && window.google.generativeAI) {
        const genAI = new window.google.generativeAI.GoogleGenerativeAI(CONFIG.GOOGLE_API_KEY);
        window.aiModel = genAI.getGenerativeModel({ model: CONFIG.CHAT_MODEL });
        console.log('✅ AI Model Initialized');
    }
}

// Store user session
function storeUserSession(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
}

function getCurrentUser() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', initializeAI);

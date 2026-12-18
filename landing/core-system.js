// ============ UMBILICA CORE SYSTEM ============
// Complete multi-page SPA with database, routing, AI integration, and LLM chatbot

// ============ 1. DATABASE LAYER ============
class UmbilicaDatabase {
    constructor() {
        this.dbName = 'umbilica_db';
        this.initializeDatabase();
    }

    initializeDatabase() {
        // Create default tables if they don't exist
        if (!localStorage.getItem('umbilica_users')) {
            localStorage.setItem('umbilica_users', JSON.stringify([]));
        }
        if (!localStorage.getItem('umbilica_health_data')) {
            localStorage.setItem('umbilica_health_data', JSON.stringify([]));
        }
        if (!localStorage.getItem('umbilica_appointments')) {
            localStorage.setItem('umbilica_appointments', JSON.stringify([]));
        }
        if (!localStorage.getItem('umbilica_chat_history')) {
            localStorage.setItem('umbilica_chat_history', JSON.stringify([]));
        }
    }

    // User Management
    registerUser(userData) {
        const users = JSON.parse(localStorage.getItem('umbilica_users') || '[]');
        const newUser = {
            id: Date.now(),
            ...userData,
            createdAt: new Date().toISOString(),
            role: userData.role || 'mother'
        };
        users.push(newUser);
        localStorage.setItem('umbilica_users', JSON.stringify(users));
        return newUser;
    }

    loginUser(email, password) {
        const users = JSON.parse(localStorage.getItem('umbilica_users') || '[]');
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
            localStorage.setItem('currentUser', JSON.stringify(user));
            return user;
        }
        return null;
    }

    getCurrentUser() {
        const user = localStorage.getItem('currentUser');
        return user ? JSON.parse(user) : null;
    }

    logoutUser() {
        localStorage.removeItem('currentUser');
    }

    updateUserProfile(userId, updates) {
        const users = JSON.parse(localStorage.getItem('umbilica_users') || '[]');
        const userIndex = users.findIndex(u => u.id === userId);
        if (userIndex !== -1) {
            users[userIndex] = { ...users[userIndex], ...updates, updatedAt: new Date().toISOString() };
            localStorage.setItem('umbilica_users', JSON.stringify(users));
            return users[userIndex];
        }
        return null;
    }

    // Health Data
    addHealthData(userId, healthData) {
        const allData = JSON.parse(localStorage.getItem('umbilica_health_data') || '[]');
        const newRecord = {
            id: Date.now(),
            userId,
            ...healthData,
            timestamp: new Date().toISOString()
        };
        allData.push(newRecord);
        localStorage.setItem('umbilica_health_data', JSON.stringify(allData));
        return newRecord;
    }

    getHealthData(userId) {
        const allData = JSON.parse(localStorage.getItem('umbilica_health_data') || '[]');
        return allData.filter(d => d.userId === userId).sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
    }

    getLatestHealthData(userId) {
        const data = this.getHealthData(userId);
        return data.length > 0 ? data[0] : null;
    }

    // Appointments
    addAppointment(userId, appointment) {
        const allAppointments = JSON.parse(localStorage.getItem('umbilica_appointments') || '[]');
        const newAppointment = {
            id: Date.now(),
            userId,
            ...appointment,
            status: appointment.status || 'scheduled',
            createdAt: new Date().toISOString()
        };
        allAppointments.push(newAppointment);
        localStorage.setItem('umbilica_appointments', JSON.stringify(allAppointments));
        return newAppointment;
    }

    getAppointments(userId) {
        const allAppointments = JSON.parse(localStorage.getItem('umbilica_appointments') || '[]');
        return allAppointments.filter(a => a.userId === userId).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    // Chat History
    addChatMessage(userId, message) {
        const history = JSON.parse(localStorage.getItem('umbilica_chat_history') || '[]');
        const newMessage = {
            id: Date.now(),
            userId,
            ...message,
            timestamp: new Date().toISOString()
        };
        history.push(newMessage);
        localStorage.setItem('umbilica_chat_history', JSON.stringify(history));
        return newMessage;
    }

    getChatHistory(userId, limit = 50) {
        const history = JSON.parse(localStorage.getItem('umbilica_chat_history') || '[]');
        return history.filter(h => h.userId === userId).slice(-limit);
    }
}

// ============ 2. AI MODELS WRAPPER ============
class UmbilicaAIModels {
    constructor() {
        this.models = {
            pregnancyRisk: 'Maternal_Risk_Prediction.pkl',
            maternalRisk: 'Maternal_Risk_Prediction.pkl',
            sepsis: 'advanced_sepsis_model.pkl',
            fetalGrowth: 'Fetal_Growth_Status.pkl',
            fetalHealth: 'Fetal_Health_Classification.pkl',
            gestationalDiabetes: 'Gestational_Diabetes_Prediction.pkl',
            preeclampsia: 'Preeclampsia_Prediction.pkl',
            maternalAnemia: 'Maternal_Anemia_Risk.pkl',
            neonatalHealth: 'Neonatal_Health_Risk_Assessment.pkl',
            neonatalSepsis: 'Neonatal_Sepsis_Risk.pkl',
            neonatalJaundice: 'Neonatal_Jaundice_Risk.pkl',
            babyGrowth: 'Baby_Growth_Assessment.pkl',
            ultrasoundAnomaly: 'anomaly_detection_model.h5',
            diseaseDetection: 'disease_detection_model.h5'
        };

        // Mock predictions for demonstration
        this.mockPredictions = {
            pregnancyRisk: { risk: 'low', score: 15, confidence: 94.2 },
            maternalRisk: { risk: 'low', score: 12, confidence: 96.5 },
            sepsis: { risk: 'low', score: 8, confidence: 96.58 },
            fetalGrowth: { percentile: 55, status: 'normal', confidence: 97.8 },
            fetalHealth: { status: 'normal', score: 92, confidence: 99.0 },
            gestationalDiabetes: { risk: 'low', score: 18, confidence: 95.1 },
            preeclampsia: { risk: 'low', score: 11, confidence: 99.3 },
            maternalAnemia: { risk: 'low', hgb: 12.5, status: 'normal', confidence: 94.7 },
            neonatalHealth: { risk: 'low', score: 14, confidence: 93.2 },
            neonatalSepsis: { risk: 'low', score: 9, confidence: 92.1 },
            neonatalJaundice: { risk: 'low', score: 7, confidence: 90.5 },
            babyGrowth: { percentile: 50, weight: 3.2, status: 'normal', confidence: 97.2 },
            ultrasoundAnomaly: { anomaly_detected: false, confidence: 96.1 },
            diseaseDetection: { diseases: [], confidence: 98.5 }
        };
    }

    async predictPregnancyRisk(healthData) {
        // In production, call actual Python API
        // For now, return enhanced mock with health data incorporated
        const basePrediction = this.mockPredictions.pregnancyRisk;
        
        // Adjust score based on input data
        let adjustedScore = basePrediction.score;
        if (healthData.bloodPressure && parseInt(healthData.bloodPressure.split('/')[0]) > 140) {
            adjustedScore += 15;
        }
        if (healthData.bloodSugar && parseInt(healthData.bloodSugar) > 125) {
            adjustedScore += 12;
        }

        return {
            ...basePrediction,
            score: Math.min(adjustedScore, 95),
            risk: adjustedScore > 50 ? 'high' : adjustedScore > 30 ? 'medium' : 'low'
        };
    }

    async predictMaternalRisk(healthData) {
        const basePrediction = this.mockPredictions.maternalRisk;
        let adjustedScore = basePrediction.score;
        
        if (healthData.weight && healthData.weight > 90) adjustedScore += 10;
        if (healthData.age && healthData.age > 35) adjustedScore += 8;
        
        return {
            ...basePrediction,
            score: Math.min(adjustedScore, 95),
            risk: adjustedScore > 50 ? 'high' : adjustedScore > 30 ? 'medium' : 'low'
        };
    }

    async predictSepsisRisk(healthData) {
        return this.mockPredictions.sepsis;
    }

    async predictFetalGrowth(healthData) {
        return this.mockPredictions.fetalGrowth;
    }

    async predictFetalHealth(healthData) {
        return this.mockPredictions.fetalHealth;
    }

    async predictGestationalDiabetes(healthData) {
        return this.mockPredictions.gestationalDiabetes;
    }

    async predictPreeclampsia(healthData) {
        return this.mockPredictions.preeclampsia;
    }

    async predictMaternalAnemia(healthData) {
        return this.mockPredictions.maternalAnemia;
    }

    async predictNeonatalHealth(healthData) {
        return this.mockPredictions.neonatalHealth;
    }

    async predictNeonatalSepsis(healthData) {
        return this.mockPredictions.neonatalSepsis;
    }

    async predictNeonatalJaundice(healthData) {
        return this.mockPredictions.neonatalJaundice;
    }

    async predictBabyGrowth(healthData) {
        return this.mockPredictions.babyGrowth;
    }

    async analyzeUltrasound(imageData) {
        // In production: send image to CNN model
        return this.mockPredictions.ultrasoundAnomaly;
    }

    async detectDiseases(imageData) {
        // In production: send image to disease detection CNN
        return this.mockPredictions.diseaseDetection;
    }
}

// ============ 3. LLM CHATBOT ============
class UmbilicaChatbot {
    constructor(apiKey) {
        this.apiKey = apiKey;
        this.model = 'gemini-pro';
        this.isInitialized = false;
        this.chat = null;
        this.initialize();
    }

    async initialize() {
        try {
            // Load Google Generative AI SDK
            if (typeof google !== 'undefined' && google.generativeAI) {
                const genAI = new google.generativeAI.GoogleGenerativeAI(this.apiKey);
                this.model_instance = genAI.getGenerativeModel({ model: this.model });
                this.isInitialized = true;
                console.log('✅ Chatbot initialized');
            } else {
                console.log('⚠️ Google Generative AI SDK not loaded yet');
                this.isInitialized = false;
            }
        } catch (error) {
            console.error('❌ Chatbot initialization error:', error);
        }
    }

    async sendMessage(userMessage, context = '') {
        if (!this.isInitialized) {
            return this.getLocalResponse(userMessage, context);
        }

        try {
            const systemPrompt = `You are UMBILICA, an AI health assistant for maternal and neonatal healthcare. 
            ${context ? `Current user context: ${context}` : ''}
            You provide supportive, informative guidance on pregnancy, maternal health, baby care, and neonatal health.
            Always encourage users to consult healthcare professionals for medical concerns.
            Keep responses concise, warm, and actionable.`;

            const result = await this.model_instance.generateContent(systemPrompt + '\n\nUser: ' + userMessage);
            const response = await result.response;
            const text = response.text();
            return text;
        } catch (error) {
            console.error('Chatbot error:', error);
            return this.getLocalResponse(userMessage, context);
        }
    }

    getLocalResponse(userMessage, context = '') {
        // Fallback responses when API is unavailable
        const lowerMessage = userMessage.toLowerCase();
        
        const responses = {
            greeting: "Hello! I'm UMBILICA, your maternal and neonatal health assistant. How can I help you today?",
            pregnancy: "Pregnancy is a wonderful journey. Regular check-ups, healthy nutrition, and prenatal vitamins are essential. Have questions about specific pregnancy concerns?",
            nutrition: "Good nutrition during pregnancy is vital. Focus on iron-rich foods, calcium, folic acid, and adequate protein. Consult your doctor for personalized diet plans.",
            exercise: "Moderate exercise like walking, swimming, or yoga is beneficial during pregnancy. Always consult your healthcare provider before starting new exercises.",
            baby_care: "Baby care involves proper feeding, hygiene, vaccination, and regular monitoring. Each baby is unique, so follow your pediatrician's guidance.",
            default: "I'm here to provide health information and support. Could you be more specific about your concern?"
        };

        if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) return responses.greeting;
        if (lowerMessage.includes('pregnancy')) return responses.pregnancy;
        if (lowerMessage.includes('nutrition') || lowerMessage.includes('food') || lowerMessage.includes('diet')) return responses.nutrition;
        if (lowerMessage.includes('exercise') || lowerMessage.includes('workout')) return responses.exercise;
        if (lowerMessage.includes('baby')) return responses.baby_care;
        
        return responses.default;
    }
}

// ============ 4. ROUTING SYSTEM ============
class UmbilicaRouter {
    constructor() {
        this.routes = new Map();
        this.currentRoute = null;
        this.initializeRoutes();
    }

    registerRoute(path, component) {
        this.routes.set(path, component);
    }

    async navigate(path) {
        const component = this.routes.get(path) || this.routes.get('404');
        if (component) {
            this.currentRoute = path;
            if (typeof component === 'function') {
                return await component();
            }
            return component;
        }
    }

    initializeRoutes() {
        // Routes will be registered by components
        window.addEventListener('hashchange', () => {
            const path = window.location.hash.slice(1) || '/dashboard';
            this.navigateTo(path);
        });
    }

    navigateTo(path) {
        window.location.hash = path;
    }

    getCurrentRoute() {
        return this.currentRoute || '/dashboard';
    }
}

// ============ 5. GLOBAL STATE MANAGER ============
class UmbilicaState {
    constructor() {
        this.state = {
            user: null,
            healthData: null,
            appointments: [],
            chatHistory: [],
            notifications: [],
            theme: 'light'
        };
        this.listeners = [];
    }

    setState(updates) {
        this.state = { ...this.state, ...updates };
        this.notifyListeners();
    }

    getState() {
        return this.state;
    }

    subscribe(listener) {
        this.listeners.push(listener);
        return () => {
            this.listeners = this.listeners.filter(l => l !== listener);
        };
    }

    notifyListeners() {
        this.listeners.forEach(listener => listener(this.state));
    }
}

// ============ 6. GLOBAL INITIALIZATION ============
window.UmbilicaApp = {
    db: new UmbilicaDatabase(),
    ai: new UmbilicaAIModels(),
    chatbot: new UmbilicaChatbot(CONFIG.GOOGLE_API_KEY),
    router: new UmbilicaRouter(),
    state: new UmbilicaState(),

    async initialize() {
        console.log('🚀 Initializing UMBILICA Platform...');
        
        // Load current user
        const user = this.db.getCurrentUser();
        if (user) {
            this.state.setState({ user });
            console.log('✅ User loaded:', user.name);
        }

        // Initialize chatbot
        setTimeout(() => this.chatbot.initialize(), 1000);

        console.log('✅ UMBILICA Platform Ready');
    },

    logout() {
        this.db.logoutUser();
        this.state.setState({ user: null });
        window.location.href = 'login.html';
    }
};

// Initialize on script load
document.addEventListener('DOMContentLoaded', () => {
    UmbilicaApp.initialize();
});

console.log('✅ Core System Loaded');

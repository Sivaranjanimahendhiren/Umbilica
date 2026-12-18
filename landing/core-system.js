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
        this.knowledgeBase = this.buildKnowledgeBase();
        this.initialize();
    }

    buildKnowledgeBase() {
        return {
            // ===== GREETINGS & GENERAL =====
            'hello|hi|hey|greet|start': {
                question: "Hello! How can I help you?",
                answer: "Hello! I'm UMBILICA, your maternal and neonatal health assistant. I can help with questions about:\n\n📖 **Topics I can discuss**:\n• Pregnancy & trimesters\n• Prenatal care & tests\n• Nutrition & weight gain\n• Exercise & fitness\n• Health conditions (GDM, preeclampsia, anemia)\n• Labor & delivery\n• Postpartum recovery\n• Breastfeeding\n• Baby care & development\n• Vaccinations & safety\n• Mental health & emotions\n\nWhat would you like to know?"
            },

            // ===== PREGNANCY BASICS =====
            'pregnancy|pregnant|what is pregnancy|tell me about pregnancy': {
                question: "What is pregnancy like?",
                answer: "Pregnancy is divided into **3 trimesters** (9 months total):\n\n**🤰 1st Trimester (Weeks 0-12)**\n• Your body: Nausea, fatigue, breast tenderness, mood swings\n• Baby: Heart starts beating at week 4-5, all organs forming\n• Size: By week 12, baby is size of a plum\n• What to do: Schedule doctor visits, prenatal vitamins, rest\n\n**🤰 2nd Trimester (Weeks 13-26)**\n• Your body: Energy returns, \"glow\" appears, back pain starts\n• Baby: Baby movements felt (\"quickening\"), gender visible on ultrasound\n• Size: By week 20, baby is size of banana\n• Viability: By week 24, baby could survive outside with NICU support\n\n**🤰 3rd Trimester (Weeks 27-40)**\n• Your body: Fatigue returns, difficulty sleeping, frequent urination\n• Baby: Eyes open, lungs developing, turns head-down for delivery\n• Size: By week 40, baby is size of watermelon\n• What to do: Prepare for labor, childbirth classes, hospital bag\n\n**Key point**: Regular check-ups, healthy nutrition, and prenatal vitamins are ESSENTIAL. Have specific questions?"
            },

            // ===== PREGNANCY SYMPTOMS =====
            'morning sickness|nausea|vomiting|feel sick': {
                question: "I'm experiencing morning sickness. What can I do?",
                answer: "Morning sickness is VERY common (affects 80% of pregnant women):\n\n**When it happens**:\n• Usually starts: Week 4-6 of pregnancy\n• Peak: Week 8-10\n• Gets better: Most women feel better by week 12-16\n\n**Why it happens**: Hormonal changes (HCG hormone surge)\n\n**How to manage it**:\n✓ Eat small, frequent meals (every 2-3 hours)\n✓ Avoid triggers: Greasy foods, strong smells, stuffy rooms\n✓ Stay hydrated: Sip water, ginger ale, lemon water\n✓ Try ginger: Ginger tea, ginger candy, ginger supplements\n✓ Vitamin B6: 25-50mg daily (ask your doctor)\n✓ Get rest: Exhaustion makes it worse\n✓ Eat protein: Helps stabilize blood sugar\n✓ Eat crackers: Before getting out of bed in morning\n\n**When to call doctor**:\n• Can't keep any food/water down (severe vomiting)\n• Losing weight\n• Feeling faint\n• Dark urine or not urinating\n\n**Remember**: It's temporary and usually improves!"
            },

            'fatigue|tired|exhaustion|no energy': {
                question: "I'm so tired all the time. Is this normal?",
                answer: "YES! Pregnancy fatigue is VERY NORMAL:\n\n**Why you're tired**:\n• Your body is producing MORE blood\n• Hormone progesterone causes drowsiness\n• Your body is working hard to build baby\n• Changes in blood pressure and metabolism\n\n**When it's worst**:\n• 1st trimester: Usually most severe\n• Gets better in 2nd trimester\n• Returns in 3rd trimester as baby gets bigger\n\n**What you can do**:\n✓ REST as much as possible (this is your priority!)\n✓ Sleep 8-10 hours per night\n✓ Take naps (even 15-20 minutes helps)\n✓ Eat iron-rich foods: Red meat, chicken, beans, spinach\n✓ Stay hydrated: Drink plenty of water\n✓ Light exercise: Walking, yoga (boosts energy)\n✓ Delegate tasks: Ask family to help with housework\n✓ Avoid caffeine after 2pm\n✓ Eat small frequent meals (low blood sugar worsens fatigue)\n\n**When to call doctor**:\n• Fatigue suddenly gets worse\n• You have shortness of breath with fatigue\n• You have dizziness or fainting\n• Unusual headaches\n\nThis is temporary—energy returns after first trimester!"
            },

            // ===== NUTRITION =====
            'nutrition|food|diet|eating|what should i eat|what to eat|hungry': {
                question: "What should I eat during pregnancy?",
                answer: "Good nutrition is CRUCIAL for you and baby!\n\n**Key nutrients you need**:\n\n🥩 **Iron** (prevents anemia):\n• Red meat (beef), chicken, fish\n• Dark leafy greens (spinach, kale)\n• Beans and lentils\n• Fortified cereals\n• Goal: 27mg per day (prenatal vitamins help)\n\n🥛 **Calcium** (baby's bones & teeth):\n• Milk, cheese, yogurt\n• Leafy greens (collard, turnip)\n• Fortified orange juice\n• Almonds, sesame seeds\n• Goal: 1,000mg per day\n\n🥬 **Folic acid** (prevents birth defects):\n• Leafy greens: Spinach, broccoli, lettuce\n• Asparagus, Brussels sprouts\n• Fortified cereals and breads\n• Oranges, strawberries\n• Goal: 400-800mcg per day (prenatal vitamins provide this)\n\n🍗 **Protein** (baby's growth):\n• Chicken, fish, beef, pork\n• Eggs, beans, nuts, seeds\n• Yogurt, cheese, milk\n• Goal: 70g per day\n\n🥕 **Vitamins & minerals**:\n• Colorful vegetables: Orange, red, green (beta-carotene)\n• Whole grains: Brown rice, oats, whole wheat\n• Fruits: Bananas (potassium), blueberries (antioxidants)\n\n**Foods to AVOID**:\n✗ Raw/undercooked meat or fish (listeria risk)\n✗ High-mercury fish: Shark, swordfish, king mackerel (limit tuna to 6oz/week)\n✗ Unpasteurized dairy or soft cheeses (listeria)\n✗ Raw eggs (salmonella risk)\n✗ Deli meats unless heated until steaming\n✗ Alcohol (ANY amount)\n✗ Excessive caffeine (limit to 200mg/day = 1 cup coffee)\n✗ Unwashed vegetables/fruits\n\n**Healthy eating tips**:\n• Eat 5-6 small meals throughout day\n• Don't skip meals (leads to nausea)\n• Take prenatal vitamins daily\n• Stay hydrated: 8-10 glasses water/day\n• Listen to cravings: Usually your body needs something!\n\nConsult your doctor or nutritionist for personalized meal plans!"
            },

            'weight gain|how much weight should i gain|weight|obesity': {
                question: "How much weight should I gain during pregnancy?",
                answer: "Recommended weight gain depends on your PRE-PREGNANCY BMI:\n\n**Use this chart**:\n\n📊 **Underweight (BMI < 18.5)**\n• Recommended gain: 28-40 lbs (12.7-18.1 kg)\n• Why: Need extra reserves for pregnancy\n\n📊 **Normal weight (BMI 18.5-24.9)**\n• Recommended gain: 25-35 lbs (11.3-15.9 kg)\n• Most common recommendation\n\n📊 **Overweight (BMI 25-29.9)**\n• Recommended gain: 15-25 lbs (6.8-11.3 kg)\n• Less gain needed\n\n📊 **Obese (BMI ≥ 30)**\n• Recommended gain: 11-20 lbs (5-9 kg)\n• Even less gain recommended\n\n**Timeline of weight gain**:\n• **1st Trimester**: Usually 1-5 lbs total (maybe none)\n• **2nd Trimester**: About 1 lb per week (12-16 lbs)\n• **3rd Trimester**: About 1 lb per week (12-16 lbs)\n\n**Where does the weight go?**:\n• Baby: 7-8 lbs\n• Placenta: 1-2 lbs\n• Amniotic fluid: 2 lbs\n• Extra blood: 4 lbs\n• Extra fat stores: 7 lbs\n• Uterus enlargement: 2.5 lbs\n• Breast tissue: 1-3 lbs\n\n**Healthy weight gain**:\n✓ Gradual, steady gain\n✓ Based on healthy eating\n✓ Track with your doctor\n✓ Don't \"eat for two\" (only need extra 300 calories/day)\n\n**If concerned about weight**:\n• Talk to your doctor\n• See a nutritionist\n• Gentle exercise helps\n• Don't diet during pregnancy\n\nRemember: This is temporary! Most weight comes off after delivery."
            },

            // ===== EXERCISE =====
            'exercise|workout|physical activity|fitness|can i exercise|safe exercise': {
                question: "Is it safe to exercise during pregnancy?",
                answer: "YES! Moderate exercise is BENEFICIAL during pregnancy!\n\n**Benefits of exercise**:\n✅ Improved circulation and energy\n✅ Better sleep quality\n✅ Reduced back pain and constipation\n✅ Easier labor and faster recovery\n✅ Healthier weight management\n✅ Better mood and mental health\n✅ Reduced pregnancy complications\n✅ Lower risk of gestational diabetes\n\n**SAFE exercises** (all trimesters):\n✓ Walking (best overall—30 min, 5 days/week)\n✓ Swimming (excellent, easy on joints)\n✓ Prenatal yoga (stretching, flexibility)\n✓ Stationary cycling (low-impact)\n✓ Water aerobics\n✓ Modified pilates\n✓ Dancing (slow, rhythmic)\n✓ Elliptical machine\n✓ Pelvic floor exercises (Kegels)\n\n**Guidelines**:\n• Duration: 150 minutes moderate activity per week\n• Intensity: Can talk during exercise but not sing\n• Frequency: Most days of week\n• Start slow if not active before pregnancy\n\n**UNSAFE/AVOID**:\n✗ Contact sports (hockey, football, basketball)\n✗ High-impact activities (jumping, running, skydiving)\n✗ Lying flat on back after 1st trimester (reduces blood flow)\n✗ Heavy weightlifting (risk to core)\n✗ Hot yoga/sauna (overheating risk)\n✗ Exercises with fall risk (rock climbing, horseback riding)\n✗ Breath-holding or straining\n✗ Sudden direction changes or jumping\n✗ Abdominal crunches\n✗ Deep twisting exercises\n\n**Warning signs—STOP exercising and call doctor**:\n🛑 Dizziness or shortness of breath\n🛑 Chest pain\n🛑 Vaginal bleeding\n🛑 Severe abdominal pain\n🛑 Contractions\n🛑 Leakage of amniotic fluid\n\n**ALWAYS consult your healthcare provider before starting new exercises!**"
            },

            // ===== HEALTH CONDITIONS =====
            'gestational diabetes|gdm|glucose|blood sugar|diabetes during pregnancy': {
                question: "What is gestational diabetes?",
                answer: "Gestational Diabetes Mellitus (GDM) is HIGH BLOOD SUGAR during pregnancy:\n\n**Key facts**:\n• **Occurs in**: 2-10% of pregnancies\n• **When**: Usually develops in 2nd/3rd trimester\n• **Usually resolves**: After delivery (90% of cases)\n• **But**: Increases risk of Type 2 diabetes later\n\n**Risk factors** (higher risk if you have):\n✓ Family history of diabetes\n✓ Overweight/obesity\n✓ Age over 35\n✓ Previous GDM\n✓ Inactive lifestyle\n✓ Hispanic, Black, or Asian descent\n✓ Polycystic ovary syndrome (PCOS)\n\n**Screening**:\n• All pregnant women screened at 24-28 weeks\n• Test: 1-hour glucose tolerance test\n• If elevated: 3-hour test to confirm\n\n**Symptoms** (usually NONE, found by testing):\n• Increased thirst\n• Frequent urination\n• Fatigue\n• Blurred vision\n\n**Management** (most important!):\n✓ **Diet**: Reduce refined carbs, increase fiber\n  - Avoid: Sugary drinks, candy, white bread, pastries\n  - Eat: Whole grains, vegetables, protein, healthy fats\n✓ **Exercise**: 30 minutes daily moderate activity\n✓ **Monitoring**: Check blood sugar 4x daily (fasting + after meals)\n✓ **Weight**: Maintain appropriate gain (not diet to lose weight)\n✓ **Insulin**: If diet/exercise insufficient (20-30% of GDM cases)\n✓ **Frequent doctor visits**: Monitor baby's growth\n\n**Risk to baby if uncontrolled**:\n• Macrosomia (overly large baby)\n• Birth injuries during delivery\n• Low blood sugar at birth\n• Breathing problems\n• Neonatal jaundice\n• Childhood obesity/diabetes risk\n\n**Risk to mom if uncontrolled**:\n• Preeclampsia\n• Need for C-section delivery\n• Future Type 2 diabetes\n\n**After pregnancy**:\n• Blood sugar usually returns to normal\n• Monitor for Type 2 diabetes\n• Healthy lifestyle reduces future diabetes risk\n\n✅ UMBILICA predicts GDM risk early for proactive management!"
            },

            'preeclampsia|high blood pressure|bp|eclampsia|swelling|headache': {
                question: "What is preeclampsia?",
                answer: "Preeclampsia is HIGH BLOOD PRESSURE + PROTEIN IN URINE during pregnancy:\n\n**Key facts**:\n• **Occurs in**: 3-5% of pregnancies\n• **When**: Usually 2nd/3rd trimester or after delivery\n• **Severity**: Can progress to eclampsia (seizures) if untreated\n• **Serious condition**: Requires close monitoring\n\n**Risk factors** (higher risk if you have):\n✓ First pregnancy\n✓ Age over 35 or under 20\n✓ Overweight/obesity (BMI > 30)\n✓ Family history of preeclampsia\n✓ Previous preeclampsia\n✓ Multiple pregnancy (twins, triplets)\n✓ Existing high blood pressure\n✓ Kidney disease\n✓ Diabetes\n\n**Symptoms** (may have NO symptoms):\n⚠️ Severe headache (worst ever)\n⚠️ Vision changes (blurred, spots, flashing lights)\n⚠️ Right upper abdominal pain (severe)\n⚠️ Sudden swelling (face, hands, feet)\n⚠️ Rapid weight gain (>2 lbs/week)\n⚠️ Decreased urination\n⚠️ Shortness of breath\n⚠️ Dizziness or fainting\n⚠️ Nausea/vomiting\n⚠️ Confusion\n\n**Diagnosis**:\n• Blood pressure: ≥140/90 mmHg (or ≥30/15 increase from baseline)\n• Protein in urine: Detected on urinalysis\n• Blood tests: Platelets, liver function, kidney function\n• Fetal monitoring: Ultrasound, NST\n\n**Management** (depends on severity & gestational age):\n\n🟢 **MILD PREECLAMPSIA**:\n• Frequent monitoring (2-3x/week)\n• Blood pressure medications\n• Bed rest (limited activity)\n• Fetal monitoring\n• Continue pregnancy if possible to reach 37 weeks\n\n🔴 **SEVERE PREECLAMPSIA**:\n• Hospitalization\n• Medications to control BP\n• Corticosteroids to mature baby's lungs\n• Delivery planned (only cure is delivery)\n• If <34 weeks: Delay delivery if possible with treatment\n• If ≥34 weeks: Usually deliver immediately\n\n**Potential complications**:\n💔 For mom: Seizures (eclampsia), stroke, kidney failure, liver rupture\n💔 For baby: Growth restriction, low birth weight, prematurity\n\n**Prevention**:\n✓ Regular prenatal care\n✓ BP monitoring at each visit\n✓ Report symptoms immediately\n✓ Healthy diet\n✓ Appropriate exercise\n✓ Adequate sleep\n✓ Stress management\n✓ Aspirin (if high-risk, as advised by doctor)\n\n⚠️ **URGENT—Call 911 or go to ER for**:\n🚨 Severe headache with vision changes\n🚨 Severe abdominal pain\n🚨 Seizures or convulsions\n🚨 Severe shortness of breath\n🚨 Confusion or altered mental status\n🚨 Severe BP elevation (>160/110)\n\n✅ UMBILICA screens for preeclampsia risk early!"
            },

            'anemia|hemoglobin|iron|low iron|tired|fatigue|breathless': {
                question: "I think I might have anemia. What is it?",
                answer: "Anemia is LOW HEMOGLOBIN (oxygen-carrying protein in red blood cells):\n\n**Facts about pregnancy anemia**:\n• **Very common**: Affects >50% of pregnant women\n• **Why**: Pregnancy increases blood volume by 40%\n• **Need more**: Iron demands double during pregnancy\n• **Prevention**: Prenatal vitamins with iron prevent most cases\n• **Treatable**: Easy to manage with supplements and diet\n\n**Symptoms**:\n• Fatigue (more than normal pregnancy fatigue)\n• Shortness of breath (even with light activity)\n• Dizziness or lightheadedness\n• Rapid/irregular heartbeat\n• Pale skin, pale inside eyelids\n• Difficulty concentrating\n• Headaches\n• Cold hands/feet\n\n**Screening**:\n• Blood test at first prenatal visit\n• Repeat test at 28 weeks\n• More often if anemia found\n• Normal hemoglobin: 12-16 g/dL\n• Pregnant women with <11 g/dL have anemia\n\n**Risks if untreated**:\n💔 For mom: Fatigue, infections, complications during delivery\n💔 For baby: Prematurity, low birth weight, slow growth\n\n**Prevention & Treatment**:\n\n💊 **Iron supplements**:\n• Prenatal vitamins: Contain 27 mg iron (standard)\n• Take with vitamin C (orange juice) for better absorption\n• Take on empty stomach if tolerated (or with food if nausea)\n• Don't take with tea, coffee, or calcium supplements\n• Side effects: Constipation (common), dark stools (normal), nausea\n• Relieving constipation: Drink water, eat fiber, exercise\n\n🍽️ **Iron-rich foods** (eat daily):\n• **Red meat**: Beef, lamb (best absorption)\n• **Poultry**: Chicken, turkey\n• **Fish**: Salmon, tuna, sardines\n• **Legumes**: Beans, lentils, chickpeas\n• **Vegetables**: Spinach, broccoli, kale (dark leafy greens)\n• **Fortified cereals**: Check label for iron\n• **Other**: Dried fruit, pumpkin seeds, tofu\n\n🧡 **Increase absorption**:\n✓ Eat iron with vitamin C: Orange, strawberry, tomato, bell pepper\n✓ Cook in cast-iron skillet (adds iron to food)\n✓ Space iron supplements from other medications\n✓ Take prenatal vitamin daily\n\n📋 **Follow-up**:\n• Recheck blood tests after treatment\n• Iron levels improve in 2-4 weeks\n• Continue iron through pregnancy and postpartum\n• Takes 6-12 months postpartum to replenish stores\n\n✅ UMBILICA monitors anemia risk throughout pregnancy!"
            },

            // ===== FETAL DEVELOPMENT =====
            'fetal development|baby development|how big is baby|baby size|weeks': {
                question: "How does my baby develop during pregnancy?",
                answer: "Fetal development is AMAZING! Here's the journey:\n\n**FIRST TRIMESTER (Weeks 1-12)**\n\n📅 Week 1-2: **Conception & Implantation**\n• Sperm meets egg (fertilization)\n• Embryo travels down fallopian tube\n• Implants in uterus lining\n• Size: Microscopic\n\n📅 Week 3-4: **Early Development**\n• Neural tube forms (becomes brain & spinal cord)\n• Heart begins beating (you can't hear yet)\n• Primitive blood vessels form\n• Size: Smaller than grain of rice\n\n📅 Week 5-6: **Major Organs Form**\n• Brain, spinal cord developing\n• Heart now beating (can see on ultrasound)\n• Lungs beginning to form\n• Arm and leg buds appear\n• Eyes and ears developing\n• Size: Pea (5mm)\n\n📅 Week 7-8: **Facial Features**\n• Brain has two hemispheres\n• Fingers and toes forming\n• Face taking shape (eyes, nose, mouth)\n• Heart has 4 chambers\n• All organs beginning to form\n• Size: Raspberry (13mm)\n\n📅 Week 9-10: **More Details**\n• Fingerprints begin forming\n• All essential organs present\n• Heart rate detectable on doppler\n• Hair beginning to grow\n• Teeth forming in gums\n• Size: Grape (27mm)\n\n📅 Week 11-12: **End of 1st Trimester**\n• All organs formed (now maturing)\n• Facial features recognizable\n• Can suck thumb\n• Urine production begins\n• External genitalia visible (sex determinable)\n• Size: Plum (2 inches, 0.5 oz)\n\n---\n\n**SECOND TRIMESTER (Weeks 13-26)**\n\n📅 Week 13-16: **Growth Spurt**\n• Baby growing rapidly\n• Movements becoming more coordinated\n• Meconium (first stool) forming\n• Fingerprints completely formed\n• Hair starting on scalp\n• Fetal heartbeat audible with doppler\n• Size: Avocado (4.5 inches)\n\n📅 Week 17-20: **Anatomy Scan Time**\n• Detailed ultrasound shows all organs\n• Sex often determined (if wanted)\n• Baby's features now unique\n• Ears in final position\n• Vernix caseosa (protective coating) forming\n• Lanugo (fine hair) covering body\n• Size: Banana (6-7 inches, 5 oz)\n\n📅 Week 21-24: **Viability Threshold**\n• Lungs developing surfactant (breathing ability)\n• Eyes can open and close\n• Baby can hear sounds\n• Sleeping and waking cycles begin\n• Fat deposits under skin (less wrinkled)\n• **VIABILITY**: At 24 weeks, baby could survive outside with NICU support\n• Size: Corn (8 inches, 12 oz)\n\n📅 Week 25-26: **Near Viability**\n• Brain developing rapidly\n• Fingerprints and footprints permanent\n• Hand grip strengthening\n• Baby responds to touch\n• Eyes opening more frequently\n• Size: Eggplant (10 inches, 1.3-1.5 lbs)\n\n---\n\n**THIRD TRIMESTER (Weeks 27-40)**\n\n📅 Week 27-30: **Major Developments**\n• Brain rapid growth\n• Eyes now open (can see light)\n• Immune system maturing\n• Fat accumulating (gets rounder)\n• Lungs producing surfactant\n• Bones hardening (but still flexible for delivery)\n• Size: Jicama (10-11 inches, 1.5-2 lbs)\n\n📅 Week 31-34: **Nearly Fully Developed**\n• Layers of fat continuing to accumulate\n• Lungs nearly mature\n• Brain wrinkles developing (more capacity)\n• Kidneys fully developed\n• Liver can process waste\n• Most babies now head-down (ideal for delivery)\n• Size: Cantaloupe (13-14 inches, 2.5-3 lbs)\n\n📅 Week 35-37: **Finishing Touches**\n• Hair and nails continue growing\n• Immune system almost ready\n• Vernix still coating skin\n• Lanugo mostly shed\n• Baby's reflexes sharp (sucking, grasping)\n• Lungs now mature (can breathe air)\n• Size: Watermelon (15-17 inches, 4-5 lbs)\n\n📅 Week 38-40: **Full Term & Ready**\n• All organs fully mature\n• Brain development continues after birth\n• Gut bacteria colonizing (from mother)\n• Baby's immune system ready for world\n• Bones strong but flexible for delivery\n• All systems go!\n• Size: **Full size melon (19-20 inches, 6.5-9 lbs)**\n\n**KEY MILESTONES**:\n✅ Week 5-6: Heartbeat\n✅ Week 12: End of miscarriage risk (mostly)\n✅ Week 16-20: **Anatomy scan** (see organs)\n✅ Week 24: **Viability** (can survive outside)\n✅ Week 28: Third trimester begins\n✅ Week 36-37: **Full term** (safe to deliver)\n✅ Week 40: Due date (average)\n\n✅ UMBILICA tracks fetal development with AI predictions!"
            },

            // ===== LABOR & DELIVERY =====
            'labor|contractions|labor signs|when to call doctor|when is labor': {
                question: "What are the signs that labor is starting?",
                answer: "Labor has distinct signs! Here's what to watch for:\n\n**WEEKS BEFORE LABOR (Prodromal Signs)**\n\n🔔 **Braxton Hicks Contractions** (\"practice contractions\")\n• Irregular, don't get stronger over time\n• Usually in evening\n• Stop with movement or position change\n• Don't hurt (just uncomfortable)\n• Start around week 20, increase near end\n• **NOT true labor**\n\n🔔 **Lightening** (\"baby dropping\")\n• Baby moves lower into pelvis\n• Happens 1-4 weeks before labor\n• You might breathe easier (baby off lungs)\n• But urinate MORE frequently\n• Might feel pelvic pressure\n• Walk more heavily (like waddle)\n\n🔔 **Nesting Urge**\n• Sudden burst of energy\n• Desire to clean, organize, prepare\n• Sign labor may be near\n• Don't overdo it!\n\n---\n\n**DAYS/HOURS BEFORE LABOR (Early Signs)**\n\n🔴 **Mucus Plug**\n• Thick, mucus-like discharge\n• May be clear, pink, or brownish (\"bloody show\")\n• Plug that protected baby is now passing\n• Can happen days or hours before labor\n• **If bright red bleeding**: Call doctor\n\n🔴 **Diarrhea**\n• Loose stools 1-2 weeks before labor\n• Body's natural way of emptying bowels\n• Normal preparation\n\n🔴 **Weight Loss**\n• Might lose 1-2 lbs before labor\n• Loss of water weight\n• Normal sign\n\n🔴 **Increase in Vaginal Discharge**\n• More watery/stringy discharge\n• Sign cervix is dilating\n• May be tinged with blood\n\n🔴 **Restlessness**\n• Can't get comfortable\n• Difficulty sleeping\n• Feeling anxious or \"something's about to happen\"\n\n---\n\n**ACTUAL LABOR (TRUE CONTRACTIONS)**\n\n🚨 **TRUE LABOR CONTRACTIONS**:\n• **Regular**: Occur at set intervals\n• **Progressive**: Get closer together and stronger\n• **Painful**: Usually lower back or lower abdomen\n• **Persistent**: Continue whether moving or resting\n• **Increasing intensity**: Each contraction stronger than last\n• **Last longer**: Build in intensity\n\n**How to time contractions**:\n1. Note start of contraction\n2. Note start of NEXT contraction\n3. That's your contraction interval\n4. Example: Contractions 5 minutes apart = 12/hour\n\n---\n\n**WHEN TO CALL YOUR DOCTOR**\n\n📞 **CALL DOCTOR DURING BUSINESS HOURS for**:\n• Questions about signs\n• Mucus plug loss\n• Light spotting\n• Loose stools\n• Increased pressure\n\n📞 **CALL DOCTOR IMMEDIATELY (or on-call) for**:\n• Contractions every 5 minutes for 1+ hour\n• Vaginal bleeding (more than spotting)\n• Sudden gush of fluid (might be amniotic)\n• Severe pain\n• Decreased baby movement\n• Leakage of amniotic fluid\n\n🚨 **GO TO ER/CALL 911 for**:\n• Heavy vaginal bleeding (soaking pad in <1 hour)\n• Severe abdominal pain\n• Dizziness or fainting\n• Difficulty breathing\n• Chest pain\n• Signs of stroke/seizure\n• Trauma/accident\n\n---\n\n**FALSE LABOR vs TRUE LABOR**\n\n| Feature | False Labor | True Labor |\n|---------|------------|----------|\n| Interval | Irregular, random | Regular, predictable |\n| Progression | Stay same strength | Get stronger |\n| Intensity | Mild, uncomfortable | Moderate to severe pain |\n| Location | Front of abdomen | Lower back + front |\n| Movement | Stop with movement | Continue regardless |\n| Cervix changes | None | Dilates and effaces |\n\n---\n\n**WHAT TO EXPECT AT HOSPITAL**\n\n✓ Admitted if truly in labor (cervix dilating)\n✓ IV placed\n✓ Fetal monitoring starts\n✓ Pain management discussed\n✓ Labor progression monitored\n✓ Allowed to move, eat, drink (varies by hospital)\n✓ Support person(s) stay with you\n✓ Updates every 1-2 hours\n✓ Second stage: Push when feel urge\n✓ Third stage: Deliver placenta\n✓ Fourth stage: Recovery and bonding\n\n✅ Trust your instincts—if something doesn't feel right, call your doctor!"
            },

            // ===== POSTPARTUM =====
            'postpartum|after delivery|recovery|post-pregnancy': {
                question: "What happens after I deliver the baby?",
                answer: "Postpartum recovery is a process! Here's the timeline:\n\n**FIRST HOUR (4th Trimester Begins)**\n\n🏥 **What happens**:\n• Baby skin-to-skin with you (bonding)\n• Placenta delivered (you'll have contractions to help)\n• Doctor checks for bleeding\n• Uterus massage to contract (feels like cramps)\n• IV fluids continue\n• Vitals monitored\n• If you had pain relief, monitored for effects\n\n💊 **Pain management**:\n✓ Medication for pain (Tylenol, ibuprofen, narcotics)\n✓ Perineal ice packs (soothes area)\n✓ Position changes for comfort\n✓ Relaxation techniques\n\n---\n\n**FIRST 24 HOURS**\n\n🩸 **Bleeding** (normal):\n• Heavy vaginal bleeding (saturate pads quickly)\n• Passes clots (some normal, fist-sized = call doctor)\n• Dark red lochia (discharge)\n• Lasts 24-48 hours heavy\n• Then decreases\n\n🏥 **What to do**:\n• Change pads frequently\n• Wear disposable underwear (they're free!)\n• Sit/lie down as much as possible\n• Ice packs 20 min on/off\n• Sitz baths (warm salt water baths)\n• Pelvic floor exercises (Kegels) start\n\n💪 **Movement**:\n• Start walking immediately (prevents blood clots)\n• Short walks around hospital\n• Gradually increase\n• Compression stockings often provided\n\n🚽 **Bathroom**:\n• First bowel movement may be difficult\n• Stool softeners provided\n• Don't strain\n• Perineal pain normal\n\n---\n\n**FIRST WEEK**\n\n📅 **What to expect**:\n• Pain peaks around day 3 (uterus shrinking)\n• Bleeding still heavy but decreasing\n• Lochia changes from red to brownish\n• Hormone drop = mood swings, crying\n• Engorged/sore breasts (especially if breastfeeding)\n• Difficulty sitting comfortably\n• Trouble sleeping (despite exhaustion)\n\n💊 **Pain management**:\n• Ibuprofen 600mg every 6 hours (most effective)\n• Acetaminophen 500mg every 4-6 hours\n• Prescription pain medication if needed\n• Continue ice packs\n• Sitz baths 2-3x daily\n• Perineal massage\n• Proper positioning\n\n🧴 **Perineal care** (if tear/episiotomy):\n• Rinse after every bathroom use\n• Pat dry (don't wipe)\n• Wear loose clothing\n• Don't sit long periods\n• Elevate when possible\n• Sutures dissolve on own (don't remove)\n• Pain improves dramatically by week 2\n\n🫀 **Cardiovascular**:\n• Heart rate normalizes\n• Blood pressure returns to normal\n• Still at risk for blood clots first week\n• Watch for leg swelling/pain\n\n---\n\n**WEEKS 2-6** (Most Important Recovery)\n\n📅 **Physical changes**:\n• Bleeding tapers off (brownish color)\n• Lochia becomes light pink/clear\n• Soreness significantly improves\n• Pain medication usually not needed by week 2\n• Perineal tear/episiotomy mostly healed\n• Energy gradually returns\n• Sleep easier (but interrupted by baby!)\n\n👶 **Feeding established**:\n• Breastfeeding pain decreases\n• Latch improving\n• Nipples toughening\n• Milk supply established\n• Or formula feeding established\n\n💪 **Activity**:\n• Walking 20-30 minutes daily\n• Gentle pelvic floor exercises\n• Light household tasks\n• NO heavy lifting (baby okay), no vacuuming\n• NO intense exercise yet\n• Light stretching okay\n\n🏥 **Postpartum checkup** (week 6):\n• BP, weight checked\n• Uterus size/firmness evaluated\n• Perineal wound checked (if any)\n• Lochia amount assessed\n• Blood test (if anemia suspected)\n• Pelvic exam (may be uncomfortable)\n• Mental health screening (depression/anxiety questions)\n• Doctor clearance for:\n  ✓ Sex (usually okay after bleeding stops/week 3+)\n  ✓ Exercise\n  ✓ Normal activities\n  ✓ Driving\n\n---\n\n**EMOTIONAL RECOVERY**\n\n😢 **Baby Blues** (very common):\n• Crying without reason\n• Mood swings (happy to sad instantly)\n• Irritability\n• Anxiety about baby care\n• Overwhelming feelings\n• **When**: Starts days 1-3, peaks day 5, gone by week 2\n• **Normal**: Affects 50-80% of new mothers\n• **Treatment**: Support from partner, family, friends\n• **Usually resolves** on own\n\n⚠️ **Postpartum Depression** (different from blues):\n• Persistent sadness/hopelessness\n• Difficulty bonding with baby\n• Intrusive negative thoughts\n• Difficulty sleeping (even when baby sleeps)\n• Changes in appetite\n• Loss of interest in things\n• Severe anxiety\n• **Affects**: 15-20% of new mothers\n• **Treatment**: Therapy, medication (many safe with breastfeeding)\n• **SEEK HELP**: Contact doctor if experiencing\n\n---\n\n**TIMELINE TO NORMAL**\n\n⏰ **Bleeding**: 4-6 weeks (stops gradually)\n⏰ **Pain**: 1-2 weeks (most improved)\n⏰ **Energy**: 4-6 weeks (gradual return)\n⏰ **Sex**: 3+ weeks after bleeding stops\n⏰ **Exercise**: 6 weeks (get doctor clearance)\n⏰ **Full recovery**: 12 months (completely back to normal)\n\n**Remember**: Recovery varies by person and type of delivery (vaginal vs C-section).\n\n✅ Be patient with yourself. This is a major physical and emotional event!"
            },

            // ===== BREASTFEEDING =====
            'breastfeeding|breast milk|latch|nursing|breastfeed': {
                question: "How do I breastfeed my baby?",
                answer: "Breastfeeding is a learning process for both you and baby!\n\n**BENEFITS OF BREASTFEEDING**\n\n👶 For baby:\n✓ Perfect nutrition (composition changes as baby grows)\n✓ Antibodies protect from infections\n✓ Lowers SIDS risk\n✓ Reduces allergies and asthma\n✓ Better digestion\n✓ Bonding experience\n✓ Lower obesity risk later\n\n👩 For mom:\n✓ Burns 300-500 calories/day\n✓ Helps uterus contract (reduces bleeding)\n✓ Lowers breast/ovarian cancer risk\n✓ Lowers Type 2 diabetes risk\n✓ Faster recovery\n✓ Saves money (no formula cost)\n✓ Bonding experience\n\n---\n\n**GETTING STARTED (First Days)**\n\n⏰ **Early latch**:\n• Within 1 hour of birth if possible\n• Golden window for bonding and learning\n• Baby has natural rooting reflex\n• Hospital staff help first feeds\n\n🤱 **Positioning** (comfortable and correct):\n• Sit upright or reclined\n• Baby's head, shoulders, hips in straight line\n• Baby's mouth at breast level\n• Support baby's head/neck (don't push)\n• Common positions:\n  - Cradle hold (baby in arm like cradling)\n  - Cross-cradle (hold baby's shoulders)\n  - Football hold (baby tucked under arm)\n  - Side-lying (lying on side, face-to-face)\n\n👄 **Proper latch** (KEY to pain-free nursing):\n• Baby's mouth covers ENTIRE areola (not just nipple)\n• Lower lip underneath, upper lip on top\n• Baby's chin touches breast\n• Baby's nose clear (can breathe)\n• Cheeks rounded (sucking, not just nipple in mouth)\n• Should NOT hurt (mild tenderness first 10 seconds okay)\n\n**Signs of good latch**:\n✓ Mouth covers areola\n✓ No pain (or just first few seconds)\n✓ Cheeks rounded while sucking\n✓ You hear swallowing\n✓ Baby's jaw moving back/forth\n✓ Baby satisfied after feeding\n\n**Signs of BAD latch**:\n✗ Nipple pain/soreness\n✗ Only nipple in mouth (not areola)\n✗ Clicking sounds (air leaking)\n✗ No swallowing sounds\n✗ Baby frustrated/fussy\n✗ Your breast compressed/blanched\n\n---\n\n**FREQUENCY & DURATION**\n\n📋 **How often**:\n• **Week 1-2**: 8-12 times in 24 hours (every 2-3 hours)\n• **After week 2**: Usually 8-10 times daily\n• Feed on demand (baby's hunger cues)\n• Night feeds necessary (don't skip)\n\n⏱️ **How long**:\n• **Variable**: 10-45 minutes per side\n• Don't watch clock, watch baby\n• Some babies fast (10 min), some slow (45 min)\n• Empty one breast fully (varies day to day)\n• Then offer second breast (baby may refuse)\n• Next feeding, start with second breast\n\n📍 **Hunger cues** (feed when you see):\n• Root toward breast (turning head)\n• Hand-to-mouth motions\n• Increased alertness\n• Fussiness (late sign)\n• Crying (last resort)\n\n✅ **Full baby signs**:\n• Releases breast/falls asleep\n• Relaxed body\n• Satisfied expression\n• Sleepy (not forced sleep)\n\n---\n\n**WHAT BABY EATS (Milk Changes)**\n\n🥛 **Colostrum** (First few days):\n• Thick, yellowish, nutrient-dense\n• Perfect first food (small amounts needed)\n• High in antibodies\n• Acts as laxative (helps baby pass meconium)\n• Lasts 2-5 days\n\n🥛 **Transitional milk** (Days 5-14):\n• Between colostrum and mature\n• Increasing volume\n• Creamier than colostrum\n• Higher in lactose and fat\n\n🥛 **Mature milk** (After 2 weeks):\n• Thinner, more watery (normal!)\n• Foremilk: First part (watery, quenches thirst)\n• Hindmilk: Later part (fatty, filling)\n• Perfect for baby's needs\n• Composition changes with baby's needs\n\n---\n\n**COMMON BREASTFEEDING PROBLEMS**\n\n🔴 **Engorged Breasts**:\n• Breasts hard, swollen, painful\n• Happens days 3-5 (milk coming in)\n• Normal but can be managed\n\n**Solutions**:\n✓ Frequent feeding (every 2-3 hours)\n✓ Warm compress before feeding\n✓ Cold compress after feeding (15 min)\n✓ Gentle massage\n✓ Express milk manually (not pump) if needed\n✓ Ibuprofen for pain\n✓ Tight bra for support\n✓ Improves within 24-48 hours\n\n---\n\n🔴 **Nipple Pain/Soreness**:\n• Mild tenderness first few seconds normal\n• Sharp pain NOT normal\n• Usually poor latch\n\n**Solutions**:\n✓ **Fix latch** (most important!)\n✓ Change positions\n✓ Ensure entire areola in mouth\n✓ Ask lactation consultant for help\n✓ Lanolin cream on nipples\n✓ Breast shells to protect from bra\n✓ Hydrogel pads (cooling relief)\n✓ Pain medication before feeding\n✓ Express milk by hand if too painful\n✓ Usually improves within 1-2 weeks\n\n---\n\n🔴 **Plugged Duct**:\n• Tender lump in breast\n• Redness over area\n• No fever (would be mastitis)\n\n**Solutions**:\n✓ Frequent feeding (at least 8x/day)\n✓ Warm compress before feeding\n✓ Massage area gently\n✓ Change feeding positions\n✓ Cold compress after feeding\n✓ Ibuprofen\n✓ Usually resolves in 24-48 hours\n\n---\n\n🔴 **Mastitis (Infection)**:\n• Breast pain, swelling, redness\n• Flu-like symptoms (fever, chills, aches)\n• Painful to touch\n\n**Solutions**:\n✓ **Call doctor immediately** (needs antibiotics)\n✓ Continue breastfeeding (clears infection)\n✓ Frequent feeding (at least 10x/day)\n✓ Rest and fluids\n✓ Warm compress before feeding\n✓ Massage gently while nursing\n✓ Ibuprofen for pain/fever\n✓ Antibiotics safe while breastfeeding\n✓ Usually improves within 48 hours of antibiotics\n\n---\n\n🔴 **Low Milk Supply** (Rare initially):\n• Baby not gaining weight\n• Fewer wet/dirty diapers\n• Weak sucks/swallowing\n\n**Solutions**:\n✓ **Increase frequency**: Feed 10-12 times/day\n✓ **Increase duration**: Let baby nurse as long as wanted\n✓ **Power pumping**: 20 min feed, 10 min pump, 10 min feed\n✓ **Galactagogues** (milk-boosting foods): Oats, brewers yeast, flax\n✓ **Medication**: Domperidone if needed (ask doctor)\n✓ **Hydration**: Drink lots of water\n✓ **Stress**: Reduce stress (affects supply)\n✓ **Sleep**: Get rest\n✓ **Lactation consultant**: Professional help crucial\n\n---\n\n🔴 **Oversupply**:\n• Excessive milk\n• Baby coughs/sputters\n• Strong let-down\n• Baby too full\n\n**Solutions**:\n✓ One breast per feeding (alternates)\n✓ Cold compress on breast not feeding\n✓ Express small amount before feeding (reduces pressure)\n✓ Recline position (gravity helps)\n✓ Usually balances out by week 6\n\n---\n\n🔴 **Thrush** (Yeast infection):\n• Nipple pain (burning, stinging)\n• White patches in baby's mouth\n• Baby fussy during feeding\n• Mother and baby pass it back/forth\n\n**Solutions**:\n✓ **Call doctor immediately** (needs antifungal)\n✓ Antifungal cream for nipples\n✓ Antifungal drops for baby's mouth\n✓ Wash hands frequently\n✓ Sterilize pump parts\n✓ Change bra daily\n✓ Both mom and baby must be treated\n✓ Usually clears in 1-2 weeks\n\n---\n\n**LACTATION CONSULTANT**\n\n🤝 **WHO they are**:\n• Healthcare professionals specializing in breastfeeding\n• Often RN with extra certification (IBCLC)\n\n🤝 **WHEN to see**:\n• Before leaving hospital (many offer free visit)\n• Within first week (if problems)\n• If latch painful\n• If baby not gaining weight\n• If milk supply concerns\n• Any breastfeeding question\n\n🤝 **HOW to find**:\n• Ask hospital staff\n• Ask pediatrician\n• Insurance may cover\n• Often free first visit\n• Breastfeeding hotlines available\n\n---\n\n**FEEDING TIPS**\n\n✅ Drink plenty of water (thirst is natural)\n✅ Eat nutritious meals (need extra 300-500 calories/day)\n✅ Rest as much as possible\n✅ Support from partner crucial\n✅ It gets easier after first 2 weeks\n✅ Pain-free by week 3-4 (usually)\n✅ Bonding deepens with time\n✅ Exclusive breastfeeding easiest (don't need bottles/pumps initially)\n\n✅ UMBILICA supports breastfeeding journey!"
            },

            // ===== DEFAULT =====
            'default': {
                question: "How can I learn more?",
                answer: "I'm UMBILICA, your maternal and neonatal health assistant! I can help with:\n\n**📖 Popular Topics**:\n• Pregnancy & symptoms\n• Nutrition & diet\n• Exercise & activity\n• Prenatal care\n• Health conditions (GDM, preeclampsia, anemia)\n• Fetal development\n• Labor signs\n• Postpartum recovery\n• Breastfeeding\n• Baby care\n• Vaccinations\n• Mental health\n• Emergencies\n\n**❓ Try asking me**:\n\"How much should I gain?\"\n\"Is exercise safe?\"\n\"What's gestational diabetes?\"\n\"How do I breastfeed?\"\n\"When is labor starting?\"\n\"How big is my baby?\"\n\"I think I have depression\"\n\"When should I call my doctor?\"\n\n**⚕️ Always consult your healthcare provider for**:\n• Personal medical advice\n• Medication questions\n• Unusual symptoms\n• Medical emergencies\n\nWhat would you like to know?"
            }
        };
    }

    async initialize() {
        try {
            // Try to load Google Generative AI SDK
            if (typeof google !== 'undefined' && google.generativeAI) {
                const genAI = new google.generativeAI.GoogleGenerativeAI(this.apiKey);
                this.model_instance = genAI.getGenerativeModel({ model: this.model });
                this.isInitialized = true;
                console.log('✅ Chatbot initialized with Gemini API');
            } else {
                console.log('⚠️ Google Generative AI SDK not available, using knowledge base');
                this.isInitialized = false;
            }
        } catch (error) {
            console.error('❌ Chatbot initialization error:', error);
            this.isInitialized = false;
        }
    }

    async sendMessage(userMessage, context = '') {
        try {
            if (this.isInitialized && this.model_instance) {
                return await this.getAPIResponse(userMessage, context);
            } else {
                return this.getKnowledgeBaseResponse(userMessage, context);
            }
        } catch (error) {
            console.error('Chatbot error:', error);
            return this.getKnowledgeBaseResponse(userMessage, context);
        }
    }

    async getAPIResponse(userMessage, context = '') {
        try {
            const systemPrompt = `You are UMBILICA, an AI health assistant for maternal and neonatal healthcare. 
${context ? `Current user context: ${context}` : ''}
You provide supportive, informative guidance on pregnancy, maternal health, baby care, and neonatal health.
Always encourage users to consult healthcare professionals for medical concerns.
Keep responses concise, warm, and actionable.
Format responses with clear structure and bullet points when helpful.`;

            const result = await this.model_instance.generateContent(systemPrompt + '\n\nUser: ' + userMessage);
            const response = await result.response;
            const text = response.text();
            return text;
        } catch (error) {
            console.error('API error:', error);
            return this.getKnowledgeBaseResponse(userMessage, context);
        }
    }

    getKnowledgeBaseResponse(userMessage, context = '') {
        const lowerMessage = userMessage.toLowerCase().trim();
        
        // Search knowledge base
        for (const [keywords, response] of Object.entries(this.knowledgeBase)) {
            const keywordArray = keywords.split('|');
            if (keywordArray.some(keyword => lowerMessage.includes(keyword))) {
                return response;
            }
        }
        
        // If no match found, return helpful default
        return `I'm UMBILICA, your maternal and neonatal health assistant. I can help with questions about:\n\n• **Pregnancy & Trimesters**: Development stages, symptoms\n• **Prenatal Care**: Doctor visits, tests, ultrasounds\n• **Nutrition**: Foods to eat/avoid, weight gain\n• **Exercise**: Safe activities during pregnancy\n• **Health Conditions**: Gestational diabetes, preeclampsia, anemia\n• **Labor & Delivery**: Signs, preparation, pain management\n• **Postpartum**: Recovery, breastfeeding, mental health\n• **Baby Care**: Feeding, sleep, immunizations, common concerns\n• **Emergencies**: When to call doctor or 911\n\nWhat would you like to know more about?`;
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

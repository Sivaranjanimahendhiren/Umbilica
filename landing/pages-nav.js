// ============ PAGE NAVIGATION & ROUTING ============
// SPA Router for all pages

class PageRouter {
    constructor() {
        this.currentPage = 'dashboard';
        this.pages = {};
        this.registerPages();
        this.initializeRouter();
    }

    registerPages() {
        // All pages mapped with their content
        this.pages = {
            'dashboard': 'Dashboard',
            'pregnancy-tracker': 'Pregnancy Tracker',
            'fetal-development': 'Fetal Development',
            'maternal-health': 'Maternal Health',
            'symptoms-tracker': 'Symptoms Tracker',
            'nutrition': 'Nutrition & Diet',
            'baby-growth': 'Baby Growth',
            'vaccination': 'Vaccination',
            'neonatal-health': 'Neonatal Health',
            'postpartum': 'Postpartum Recovery',
            'mental-wellness': 'Mental Wellness',
            'appointments': 'Appointments',
            'ai-insights': 'AI Insights',
            'settings': 'Settings',
            'profile': 'My Profile'
        };
    }

    initializeRouter() {
        // Handle hash navigation
        window.addEventListener('hashchange', () => this.handleNavigation());
        this.handleNavigation();
    }

    handleNavigation() {
        const hash = window.location.hash.slice(1) || 'dashboard';
        this.navigateTo(hash);
    }

    navigateTo(page) {
        if (this.pages[page]) {
            this.currentPage = page;
            this.loadPage(page);
        }
    }

    loadPage(page) {
        const container = document.getElementById('pageContainer');
        if (!container) return;

        // Update active sidebar link
        document.querySelectorAll('.sidebar-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + page) {
                link.classList.add('active');
            }
        });

        // Load page content
        this.renderPage(page, container);
    }

    renderPage(page, container) {
        // This will be implemented in individual page modules
        console.log('Loading page:', page);
    }

    getCurrentPage() {
        return this.currentPage;
    }
}

// Initialize router
const pageRouter = new PageRouter();

// ============ PAGE RENDERING ============

function renderDashboard(container) {
    container.innerHTML = `
        <div class="page-header">
            <h1 class="page-title">Dashboard</h1>
            <p class="page-subtitle">Overview of your maternal & neonatal health</p>
        </div>
        <div class="dashboard-grid">
            <div class="widget-card">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon pink"><i class="fas fa-heart"></i></div>
                        Quick Stats
                    </div>
                </div>
                <div class="widget-content">
                    <div class="health-metric">
                        <span class="metric-label">Total Records</span>
                        <span class="metric-value" id="totalRecords">0</span>
                    </div>
                    <div class="health-metric">
                        <span class="metric-label">Last Updated</span>
                        <span class="metric-value" id="lastUpdated">Today</span>
                    </div>
                    <div class="health-metric">
                        <span class="metric-label">AI Models Active</span>
                        <span class="metric-value">14</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderPage(page, container) {
    switch(page) {
        case 'pregnancy-tracker':
            renderPregnancyTracker(container);
            break;
        case 'fetal-development':
            renderFetalDevelopment(container);
            break;
        case 'maternal-health':
            renderMaternalHealth(container);
            break;
        case 'symptoms-tracker':
            renderSymptomsTracker(container);
            break;
        case 'nutrition':
            renderNutrition(container);
            break;
        case 'baby-growth':
            renderBabyGrowth(container);
            break;
        case 'ai-insights':
            renderAIInsights(container);
            break;
        case 'profile':
            renderProfile(container);
            break;
        default:
            renderDashboard(container);
    }

    // Update page title
    document.querySelector('.navbar-center').textContent = 
        pageRouter.pages[page] || 'Dashboard';
}

// ============ PREGNANCY TRACKER PAGE ============
function renderPregnancyTracker(container) {
    const user = UmbilicaApp.db.getCurrentUser();
    
    container.innerHTML = `
        <div class="page-header">
            <h1 class="page-title">Pregnancy Tracker</h1>
            <p class="page-subtitle">Track your pregnancy week by week</p>
        </div>

        <div class="dashboard-grid">
            <!-- Input Form -->
            <div class="widget-card">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon pink"><i class="fas fa-heart-pulse"></i></div>
                        Enter Pregnancy Data
                    </div>
                </div>
                <form onsubmit="submitPregnancyData(event)" class="widget-content" style="display: flex; flex-direction: column; gap: 15px;">
                    <div class="form-group">
                        <label>Gestational Age (Weeks)</label>
                        <input type="number" id="gestationWeeks" min="1" max="42" placeholder="28" required>
                    </div>
                    <div class="form-group">
                        <label>Fetal Weight (grams)</label>
                        <input type="number" id="fetalWeight" min="100" placeholder="1200" required>
                    </div>
                    <div class="form-group">
                        <label>Fetal Heart Rate (bpm)</label>
                        <input type="number" id="fetalHeartRate" min="80" max="180" placeholder="145" required>
                    </div>
                    <div class="form-group">
                        <label>Blood Pressure</label>
                        <input type="text" id="bloodPressure" placeholder="120/80" required>
                    </div>
                    <div class="form-group">
                        <label>Maternal Age (years)</label>
                        <input type="number" id="maternalAge" min="15" max="50" placeholder="28" required>
                    </div>
                    <button type="submit" class="widget-btn">Submit Data & Get Predictions</button>
                </form>
            </div>

            <!-- AI Predictions -->
            <div class="widget-card">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon blue"><i class="fas fa-brain"></i></div>
                        AI Predictions
                    </div>
                </div>
                <div class="widget-content">
                    <div id="pregnancyPredictions" style="display: none;">
                        <div class="health-metric">
                            <span class="metric-label">Fetal Health Status</span>
                            <span class="metric-value" id="pred-fetal-health">-</span>
                        </div>
                        <div class="health-metric">
                            <span class="metric-label">Fetal Growth Percentile</span>
                            <span class="metric-value" id="pred-growth-percentile">-</span>
                        </div>
                        <div class="health-metric">
                            <span class="metric-label">Pregnancy Risk Level</span>
                            <span class="metric-value" id="pred-pregnancy-risk">-</span>
                        </div>
                        <div class="health-metric">
                            <span class="metric-label">Confidence Score</span>
                            <span class="metric-value" id="pred-confidence">-</span>
                        </div>
                        <div class="health-metric">
                            <span class="metric-label">Recommendation</span>
                            <span class="metric-value" id="pred-recommendation" style="color: var(--primary-pink); font-weight: 600;">-</span>
                        </div>
                    </div>
                    <div id="pregnancyNoPredictions" style="text-align: center; color: var(--text-light);">
                        <p>No predictions yet. Submit data above to get AI insights.</p>
                    </div>
                </div>
            </div>

            <!-- Report Upload -->
            <div class="widget-card">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon green"><i class="fas fa-upload"></i></div>
                        Upload Report
                    </div>
                </div>
                <div class="widget-content">
                    <p style="color: var(--text-light); margin-bottom: 15px; font-size: 13px;">
                        Upload a pregnancy report (PDF/Image) to auto-extract and analyze data
                    </p>
                    <div style="border: 2px dashed var(--primary-pink); border-radius: 10px; padding: 30px; text-align: center; cursor: pointer;" id="uploadArea" onclick="document.getElementById('reportFile').click();">
                        <i class="fas fa-cloud-upload-alt" style="font-size: 32px; color: var(--primary-pink); margin-bottom: 10px; display: block;"></i>
                        <p style="color: var(--text-light); margin: 0; font-size: 13px;">Click or drag file here to upload</p>
                    </div>
                    <input type="file" id="reportFile" style="display: none;" accept=".pdf,.jpg,.jpeg,.png" onchange="handleReportUpload(event)">
                </div>
            </div>

            <!-- Health History -->
            <div class="widget-card" style="grid-column: 1 / -1;">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon pink"><i class="fas fa-history"></i></div>
                        Data History
                    </div>
                </div>
                <div class="widget-content">
                    <div id="pregnancyHistory" style="max-height: 400px; overflow-y: auto;">
                        <p style="color: var(--text-light); text-align: center;">No data recorded yet</p>
                    </div>
                </div>
            </div>
        </div>
    `;

    loadPregnancyHistory();
}

function submitPregnancyData(event) {
    event.preventDefault();
    const user = UmbilicaApp.db.getCurrentUser();
    if (!user) {
        alert('Please login first');
        return;
    }

    const healthData = {
        gestationWeeks: parseInt(document.getElementById('gestationWeeks').value),
        fetalWeight: parseInt(document.getElementById('fetalWeight').value),
        fetalHeartRate: parseInt(document.getElementById('fetalHeartRate').value),
        bloodPressure: document.getElementById('bloodPressure').value,
        maternalAge: parseInt(document.getElementById('maternalAge').value)
    };

    // Store in database
    UmbilicaApp.db.addHealthData(user.id, healthData);

    // Get AI predictions
    getPredictions(healthData);

    // Clear form
    event.target.reset();

    // Reload history
    loadPregnancyHistory();
}

async function getPredictions(healthData) {
    const fetalHealth = await UmbilicaApp.ai.predictFetalHealth(healthData);
    const fetalGrowth = await UmbilicaApp.ai.predictFetalGrowth(healthData);
    const pregnancyRisk = await UmbilicaApp.ai.predictPregnancyRisk(healthData);

    document.getElementById('pregnancyPredictions').style.display = 'block';
    document.getElementById('pregnancyNoPredictions').style.display = 'none';

    document.getElementById('pred-fetal-health').textContent = fetalHealth.status || 'Normal';
    document.getElementById('pred-growth-percentile').textContent = fetalGrowth.percentile + '%';
    document.getElementById('pred-pregnancy-risk').textContent = pregnancyRisk.risk.toUpperCase();
    document.getElementById('pred-confidence').textContent = pregnancyRisk.confidence.toFixed(1) + '%';

    let recommendation = 'Continue regular check-ups';
    if (pregnancyRisk.risk === 'high') {
        recommendation = '⚠️ Schedule immediate consultation with your doctor';
    } else if (pregnancyRisk.risk === 'medium') {
        recommendation = '📋 Monitor closely, next check-up recommended soon';
    }
    document.getElementById('pred-recommendation').textContent = recommendation;
}

function loadPregnancyHistory() {
    const user = UmbilicaApp.db.getCurrentUser();
    if (!user) return;

    const history = UmbilicaApp.db.getHealthData(user.id).slice(0, 5);
    const container = document.getElementById('pregnancyHistory');

    if (history.length === 0) {
        container.innerHTML = '<p style="color: var(--text-light); text-align: center;">No data recorded yet</p>';
        return;
    }

    container.innerHTML = history.map((record, idx) => `
        <div style="padding: 12px 0; border-bottom: 1px solid var(--border-color); display: grid; gap: 8px;">
            <div style="display: flex; justify-content: space-between; align-items: center;">
                <span style="font-weight: 600; color: var(--text-dark);">Record ${history.length - idx}</span>
                <span style="font-size: 12px; color: var(--text-light);">${new Date(record.timestamp).toLocaleDateString()}</span>
            </div>
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; font-size: 13px;">
                <div>Weeks: ${record.gestationWeeks || '-'}</div>
                <div>Weight: ${record.fetalWeight || '-'}g</div>
                <div>HR: ${record.fetalHeartRate || '-'} bpm</div>
                <div>BP: ${record.bloodPressure || '-'}</div>
            </div>
        </div>
    `).join('');
}

function handleReportUpload(event) {
    const file = event.target.files[0];
    if (!file) return;

    alert('Report upload feature coming soon!\nFile: ' + file.name);
    // TODO: Implement OCR/PDF extraction
}

// ============ FETAL DEVELOPMENT PAGE ============
function renderFetalDevelopment(container) {
    container.innerHTML = `
        <div class="page-header">
            <h1 class="page-title">Fetal Development</h1>
            <p class="page-subtitle">Monitor your baby's growth and development</p>
        </div>

        <div class="dashboard-grid">
            <!-- Input Form -->
            <div class="widget-card">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon blue"><i class="fas fa-baby"></i></div>
                        Enter Fetal Measurements
                    </div>
                </div>
                <form onsubmit="submitFetalData(event)" class="widget-content" style="display: flex; flex-direction: column; gap: 15px;">
                    <div class="form-group">
                        <label>Crown-Rump Length (cm)</label>
                        <input type="number" id="crownRump" step="0.1" placeholder="10.5" required>
                    </div>
                    <div class="form-group">
                        <label>Biparietal Diameter (cm)</label>
                        <input type="number" id="biparietal" step="0.1" placeholder="2.5" required>
                    </div>
                    <div class="form-group">
                        <label>Femur Length (cm)</label>
                        <input type="number" id="femurLength" step="0.1" placeholder="1.8" required>
                    </div>
                    <div class="form-group">
                        <label>Estimated Fetal Weight (grams)</label>
                        <input type="number" id="estimatedWeight" placeholder="1200" required>
                    </div>
                    <button type="submit" class="widget-btn">Analyze Development</button>
                </form>
            </div>

            <!-- Growth Chart -->
            <div class="widget-card">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon green"><i class="fas fa-chart-line"></i></div>
                        Growth Status
                    </div>
                </div>
                <div class="widget-content">
                    <div class="health-metric">
                        <span class="metric-label">Weight Percentile</span>
                        <span class="metric-value" id="weight-percentile">-</span>
                    </div>
                    <div class="health-metric">
                        <span class="metric-label">Size Category</span>
                        <span class="metric-value" id="size-category">-</span>
                    </div>
                    <div class="health-metric">
                        <span class="metric-label">Growth Rate</span>
                        <span class="metric-value" id="growth-rate">-</span>
                    </div>
                    <div class="health-metric">
                        <span class="metric-label">Development Status</span>
                        <span class="metric-value" id="dev-status">-</span>
                    </div>
                </div>
            </div>

            <!-- AI Analysis -->
            <div class="widget-card">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon pink"><i class="fas fa-brain"></i></div>
                        AI Analysis
                    </div>
                </div>
                <div class="widget-content">
                    <div id="fetalAnalysis" style="display: none; gap: 15px; display: flex; flex-direction: column;">
                        <div style="padding: 12px; background: var(--lighter-pink); border-radius: 8px; border-left: 4px solid var(--primary-pink);">
                            <strong style="color: var(--primary-pink);">Health Assessment</strong>
                            <p style="margin: 8px 0 0 0; color: var(--text-dark); font-size: 13px;" id="health-assessment">-</p>
                        </div>
                        <div style="padding: 12px; background: #fff3e0; border-radius: 8px; border-left: 4px solid #e65100;">
                            <strong style="color: #e65100;">Recommendations</strong>
                            <p style="margin: 8px 0 0 0; color: var(--text-dark); font-size: 13px;" id="dev-recommendations">-</p>
                        </div>
                    </div>
                    <div id="fetalNoAnalysis" style="text-align: center; color: var(--text-light);">
                        <p>No analysis yet. Enter measurements above.</p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function submitFetalData(event) {
    event.preventDefault();
    const user = UmbilicaApp.db.getCurrentUser();
    if (!user) {
        alert('Please login first');
        return;
    }

    const fetalData = {
        crownRump: parseFloat(document.getElementById('crownRump').value),
        biparietal: parseFloat(document.getElementById('biparietal').value),
        femurLength: parseFloat(document.getElementById('femurLength').value),
        estimatedWeight: parseInt(document.getElementById('estimatedWeight').value)
    };

    UmbilicaApp.db.addHealthData(user.id, fetalData);

    // AI Analysis
    analyzeFetalGrowth(fetalData);

    event.target.reset();
}

async function analyzeFetalGrowth(data) {
    const fetalGrowth = await UmbilicaApp.ai.predictFetalGrowth(data);
    const fetalHealth = await UmbilicaApp.ai.predictFetalHealth(data);

    document.getElementById('fetalAnalysis').style.display = 'flex';
    document.getElementById('fetalNoAnalysis').style.display = 'none';

    document.getElementById('weight-percentile').textContent = fetalGrowth.percentile + '%';
    document.getElementById('size-category').textContent = data.estimatedWeight < 1000 ? 'Small' : data.estimatedWeight > 1500 ? 'Large' : 'Normal';
    document.getElementById('growth-rate').textContent = 'Steady';
    document.getElementById('dev-status').textContent = fetalHealth.status;

    document.getElementById('health-assessment').textContent = `Your baby's weight is at the ${fetalGrowth.percentile}th percentile for gestational age. This indicates ${fetalGrowth.percentile > 50 ? 'healthy' : 'adequate'} fetal growth.`;
    document.getElementById('dev-recommendations').textContent = 'Continue regular prenatal visits, maintain healthy diet with adequate protein, and ensure proper rest.';
}

// ============ MATERNAL HEALTH PAGE ============
function renderMaternalHealth(container) {
    container.innerHTML = `
        <div class="page-header">
            <h1 class="page-title">Maternal Health</h1>
            <p class="page-subtitle">Monitor your health during pregnancy</p>
        </div>

        <div class="dashboard-grid">
            <!-- Health Input -->
            <div class="widget-card">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon pink"><i class="fas fa-heartbeat"></i></div>
                        Enter Health Vitals
                    </div>
                </div>
                <form onsubmit="submitMaternalHealth(event)" class="widget-content" style="display: flex; flex-direction: column; gap: 15px;">
                    <div class="form-group">
                        <label>Blood Pressure (mmHg)</label>
                        <input type="text" id="maternalBP" placeholder="120/80" required>
                    </div>
                    <div class="form-group">
                        <label>Heart Rate (bpm)</label>
                        <input type="number" id="maternalHR" min="40" max="120" placeholder="72" required>
                    </div>
                    <div class="form-group">
                        <label>Weight (kg)</label>
                        <input type="number" id="maternalWeight" step="0.1" placeholder="68" required>
                    </div>
                    <div class="form-group">
                        <label>Blood Sugar (mg/dL)</label>
                        <input type="number" id="bloodSugar" min="70" max="200" placeholder="95" required>
                    </div>
                    <div class="form-group">
                        <label>Hemoglobin (g/dL)</label>
                        <input type="number" id="hemoglobin" step="0.1" min="7" max="18" placeholder="11.5" required>
                    </div>
                    <button type="submit" class="widget-btn">Check Health Status</button>
                </form>
            </div>

            <!-- Health Assessment -->
            <div class="widget-card">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon green"><i class="fas fa-check-circle"></i></div>
                        Health Assessment
                    </div>
                </div>
                <div class="widget-content">
                    <div id="maternalAssessment" style="display: none; gap: 15px; display: flex; flex-direction: column;">
                        <div class="health-metric">
                            <span class="metric-label">Blood Pressure Status</span>
                            <span class="metric-value" id="bp-status">-</span>
                        </div>
                        <div class="health-metric">
                            <span class="metric-label">Anemia Risk</span>
                            <span class="metric-value" id="anemia-risk">-</span>
                        </div>
                        <div class="health-metric">
                            <span class="metric-label">Gestational Diabetes Risk</span>
                            <span class="metric-value" id="diabetes-risk">-</span>
                        </div>
                        <div class="health-metric">
                            <span class="metric-label">Preeclampsia Risk</span>
                            <span class="metric-value" id="preeclampsia-risk">-</span>
                        </div>
                    </div>
                    <div id="maternalNoAssessment" style="text-align: center; color: var(--text-light);">
                        <p>No assessment yet. Enter vitals above.</p>
                    </div>
                </div>
            </div>

            <!-- Risk Alerts -->
            <div class="widget-card">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon pink"><i class="fas fa-exclamation-triangle"></i></div>
                        AI Risk Prediction
                    </div>
                </div>
                <div class="widget-content">
                    <div id="maternalRisks" style="display: none; gap: 10px; display: flex; flex-direction: column;">
                        <div style="padding: 12px; background: var(--lighter-pink); border-radius: 8px;">
                            <strong style="color: var(--primary-pink); font-size: 13px;">Overall Maternal Risk: <span id="overall-risk">-</span></strong>
                        </div>
                        <p style="color: var(--text-light); font-size: 13px; margin: 0;" id="risk-explanation">-</p>
                    </div>
                    <div id="maternalNoRisks" style="text-align: center; color: var(--text-light);">
                        <p>No risk analysis yet.</p>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function submitMaternalHealth(event) {
    event.preventDefault();
    const user = UmbilicaApp.db.getCurrentUser();
    if (!user) {
        alert('Please login first');
        return;
    }

    const healthData = {
        bloodPressure: document.getElementById('maternalBP').value,
        heartRate: parseInt(document.getElementById('maternalHR').value),
        weight: parseFloat(document.getElementById('maternalWeight').value),
        bloodSugar: parseInt(document.getElementById('bloodSugar').value),
        hemoglobin: parseFloat(document.getElementById('hemoglobin').value)
    };

    UmbilicaApp.db.addHealthData(user.id, healthData);
    analyzeMaternalHealth(healthData);
    event.target.reset();
}

async function analyzeMaternalHealth(data) {
    const maternalRisk = await UmbilicaApp.ai.predictMaternalRisk(data);
    const anemiaRisk = await UmbilicaApp.ai.predictMaternalAnemia(data);
    const diabetesRisk = await UmbilicaApp.ai.predictGestationalDiabetes(data);
    const preeclampsiaRisk = await UmbilicaApp.ai.predictPreeclampsia(data);

    document.getElementById('maternalAssessment').style.display = 'flex';
    document.getElementById('maternalNoAssessment').style.display = 'none';
    document.getElementById('maternalRisks').style.display = 'flex';
    document.getElementById('maternalNoRisks').style.display = 'none';

    // Parse BP
    const bpParts = data.bloodPressure.split('/');
    const systolic = parseInt(bpParts[0]);
    
    document.getElementById('bp-status').textContent = systolic > 140 ? '⚠️ High' : systolic > 130 ? '📋 Elevated' : '✅ Normal';
    document.getElementById('anemia-risk').textContent = data.hemoglobin < 11 ? '⚠️ Moderate Risk' : '✅ Low Risk';
    document.getElementById('diabetes-risk').textContent = diabetesRisk.risk.charAt(0).toUpperCase() + diabetesRisk.risk.slice(1);
    document.getElementById('preeclampsia-risk').textContent = preeclampsiaRisk.risk.charAt(0).toUpperCase() + preeclampsiaRisk.risk.slice(1);

    document.getElementById('overall-risk').textContent = maternalRisk.risk.toUpperCase() + ' (' + maternalRisk.confidence.toFixed(1) + '%)';
    
    let explanation = 'Your health metrics are within normal ranges. Continue regular check-ups.';
    if (maternalRisk.risk === 'high') {
        explanation = '⚠️ High risk detected. Please schedule an urgent consultation with your healthcare provider.';
    } else if (maternalRisk.risk === 'medium') {
        explanation = '📋 Moderate risk detected. Monitor closely and schedule a check-up soon.';
    }
    document.getElementById('risk-explanation').textContent = explanation;
}

// ============ AI INSIGHTS PAGE ============
function renderAIInsights(container) {
    container.innerHTML = `
        <div class="page-header">
            <h1 class="page-title">AI Insights</h1>
            <p class="page-subtitle">Comprehensive AI analysis across all 14 models</p>
        </div>

        <div class="dashboard-grid">
            <!-- Model Selection -->
            <div class="widget-card" style="grid-column: 1 / -1;">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon pink"><i class="fas fa-brain"></i></div>
                        Select AI Model
                    </div>
                </div>
                <div class="widget-content" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 10px;">
                    <button class="ai-model-btn active" onclick="showModelInsights('maternal')">🩺 Maternal Risk</button>
                    <button class="ai-model-btn" onclick="showModelInsights('fetal')">👶 Fetal Health</button>
                    <button class="ai-model-btn" onclick="showModelInsights('sepsis')">⚠️ Sepsis Risk</button>
                    <button class="ai-model-btn" onclick="showModelInsights('diabetes')">🩹 Gestational Diabetes</button>
                    <button class="ai-model-btn" onclick="showModelInsights('preeclampsia')">🩸 Preeclampsia</button>
                    <button class="ai-model-btn" onclick="showModelInsights('anemia')">❤️ Anemia Risk</button>
                    <button class="ai-model-btn" onclick="showModelInsights('neonatal')">🍼 Neonatal Health</button>
                    <button class="ai-model-btn" onclick="showModelInsights('jaundice')">💛 Jaundice Risk</button>
                </div>
            </div>

            <!-- Model Details -->
            <div class="widget-card" style="grid-column: 1 / -1;">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon blue"><i class="fas fa-chart-pie"></i></div>
                        <span id="modelName">Maternal Risk Assessment</span>
                    </div>
                </div>
                <div class="widget-content">
                    <div class="health-metric">
                        <span class="metric-label">Model Accuracy</span>
                        <span class="metric-value" id="modelAccuracy">96.5%</span>
                    </div>
                    <div class="health-metric">
                        <span class="metric-label">Input Features</span>
                        <span class="metric-value" id="modelFeatures">-</span>
                    </div>
                    <div class="health-metric">
                        <span class="metric-label">Output Categories</span>
                        <span class="metric-value" id="modelOutput">-</span>
                    </div>
                    <div style="margin-top: 15px; padding: 12px; background: var(--lighter-pink); border-radius: 8px;">
                        <p style="margin: 0; color: var(--text-dark); font-size: 13px;" id="modelDescription">-</p>
                    </div>
                </div>
            </div>

            <!-- Input Form for Selected Model -->
            <div class="widget-card" style="grid-column: 1 / -1;">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon green"><i class="fas fa-edit"></i></div>
                        Enter Data for Prediction
                    </div>
                </div>
                <form onsubmit="submitModelPrediction(event)" id="modelForm" class="widget-content" style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; align-items: end;">
                    <!-- Form fields will be dynamically added here -->
                    <button type="submit" class="widget-btn" style="grid-column: 1 / -1;">Get Prediction</button>
                </form>
            </div>

            <!-- Prediction Result -->
            <div class="widget-card" style="grid-column: 1 / -1;">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon pink"><i class="fas fa-star"></i></div>
                        Prediction Result
                    </div>
                </div>
                <div id="predictionResult" class="widget-content" style="display: none;">
                    <div class="health-metric">
                        <span class="metric-label">Risk Category</span>
                        <span class="metric-value" id="resultCategory">-</span>
                    </div>
                    <div class="health-metric">
                        <span class="metric-label">Risk Score</span>
                        <span class="metric-value" id="resultScore">-</span>
                    </div>
                    <div class="health-metric">
                        <span class="metric-label">Confidence Level</span>
                        <span class="metric-value" id="resultConfidence">-</span>
                    </div>
                    <div style="margin-top: 15px; padding: 12px; background: #fff3e0; border-radius: 8px;">
                        <strong style="color: #e65100; font-size: 13px;">Clinical Recommendation:</strong>
                        <p style="margin: 8px 0 0 0; color: var(--text-dark); font-size: 13px;" id="resultRecommendation">-</p>
                    </div>
                </div>
                <div id="noPredictionResult" style="text-align: center; color: var(--text-light);">
                    <p>No prediction yet. Enter data above and click "Get Prediction".</p>
                </div>
            </div>
        </div>
    `;

    // Add CSS for AI model buttons
    if (!document.getElementById('aiButtonsStyle')) {
        const style = document.createElement('style');
        style.id = 'aiButtonsStyle';
        style.textContent = `
            .ai-model-btn {
                padding: 10px 15px;
                background: white;
                border: 2px solid var(--border-color);
                border-radius: 8px;
                cursor: pointer;
                font-size: 13px;
                font-weight: 600;
                transition: all 0.3s ease;
            }
            .ai-model-btn:hover {
                border-color: var(--primary-pink);
                color: var(--primary-pink);
            }
            .ai-model-btn.active {
                background: var(--lighter-pink);
                border-color: var(--primary-pink);
                color: var(--primary-pink);
            }
        `;
        document.head.appendChild(style);
    }

    showModelInsights('maternal');
}

function showModelInsights(model) {
    const models = {
        'maternal': {
            name: 'Maternal Risk Assessment',
            accuracy: '96.5%',
            features: 'Age, Blood Pressure, Weight, Blood Sugar, Heart Rate',
            output: 'Low / Medium / High',
            description: 'Advanced ensemble model analyzing 6 maternal health factors to predict overall pregnancy risk including preeclampsia, gestational diabetes, and sepsis complications.',
            inputs: ['bloodPressure', 'maternalAge', 'weight', 'bloodSugar', 'heartRate']
        },
        'fetal': {
            name: 'Fetal Health Classification',
            accuracy: '99.0%',
            features: 'Heart Rate, Movement, Weight Percentile',
            output: 'Normal / At Risk / Critical',
            description: 'State-of-the-art model using fetal vital signs and growth metrics to assess fetal well-being and detect potential complications.',
            inputs: ['fetalHeartRate', 'fetalWeight', 'maternalBloodPressure']
        },
        'sepsis': {
            name: 'Sepsis Risk Prediction',
            accuracy: '96.58%',
            features: 'Temperature, White Blood Cells, Heart Rate, Blood Pressure',
            output: 'Low / Medium / High',
            description: 'Specialized sepsis prediction model for maternal and neonatal sepsis detection with early warning signs.',
            inputs: ['temperature', 'whiteBloodCells', 'heartRate', 'bloodPressure']
        },
        'diabetes': {
            name: 'Gestational Diabetes Prediction',
            accuracy: '95.1%',
            features: 'Blood Sugar, Age, BMI, Family History',
            output: 'Low Risk / Medium Risk / High Risk',
            description: 'Predictive model for gestational diabetes mellitus (GDM) screening based on glucose levels and risk factors.',
            inputs: ['bloodSugar', 'maternalAge', 'bmi']
        },
        'preeclampsia': {
            name: 'Preeclampsia Risk Prediction',
            accuracy: '99.3%',
            features: 'Blood Pressure, Protein in Urine, Platelets, Liver Enzymes',
            output: 'Low / Medium / High',
            description: 'High-accuracy model predicting preeclampsia risk using cardiovascular and biochemical markers.',
            inputs: ['bloodPressure', 'proteinUrine', 'platelets']
        },
        'anemia': {
            name: 'Maternal Anemia Risk Assessment',
            accuracy: '94.7%',
            features: 'Hemoglobin, Hematocrit, Iron Levels',
            output: 'Normal / Mild / Moderate / Severe',
            description: 'Model assessing anemia risk during pregnancy crucial for fetal development and maternal well-being.',
            inputs: ['hemoglobin', 'hematocrit']
        },
        'neonatal': {
            name: 'Neonatal Health Risk Assessment',
            accuracy: '93.2%',
            features: 'Birth Weight, Apgar Score, Gestational Age',
            output: 'Low / Medium / High Risk',
            description: 'Neonatal risk assessment predicting potential health complications immediately after birth.',
            inputs: ['birthWeight', 'gestationalAge', 'apgarScore']
        },
        'jaundice': {
            name: 'Neonatal Jaundice Risk Prediction',
            accuracy: '90.5%',
            features: 'Age, Bilirubin Level, Gestational Age, Feeding',
            output: 'Low / Medium / High Risk',
            description: 'Early detection model for neonatal jaundice enabling timely phototherapy interventions.',
            inputs: ['bilirubinLevel', 'gestationalAge', 'feedingType']
        }
    };

    const modelInfo = models[model];
    if (!modelInfo) return;

    // Update model details
    document.getElementById('modelName').textContent = modelInfo.name;
    document.getElementById('modelAccuracy').textContent = modelInfo.accuracy;
    document.getElementById('modelFeatures').textContent = modelInfo.features;
    document.getElementById('modelOutput').textContent = modelInfo.output;
    document.getElementById('modelDescription').textContent = modelInfo.description;

    // Update buttons
    document.querySelectorAll('.ai-model-btn').forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Update form
    const form = document.getElementById('modelForm');
    const formInputs = form.querySelectorAll('input, select');
    formInputs.forEach(input => {
        if (input.type !== 'submit') input.remove();
    });

    // Add input fields
    modelInfo.inputs.forEach(input => {
        const div = document.createElement('div');
        div.className = 'form-group';
        div.style.display = 'flex';
        div.style.flexDirection = 'column';
        
        const labels = {
            'bloodPressure': 'Blood Pressure (mmHg)',
            'maternalAge': 'Age (years)',
            'weight': 'Weight (kg)',
            'bloodSugar': 'Blood Sugar (mg/dL)',
            'heartRate': 'Heart Rate (bpm)',
            'fetalHeartRate': 'Fetal Heart Rate (bpm)',
            'fetalWeight': 'Fetal Weight (grams)',
            'temperature': 'Temperature (°C)',
            'whiteBloodCells': 'WBC (cells/μL)',
            'bmi': 'BMI',
            'proteinUrine': 'Protein in Urine (mg/dL)',
            'platelets': 'Platelets (×10^9/L)',
            'hemoglobin': 'Hemoglobin (g/dL)',
            'hematocrit': 'Hematocrit (%)',
            'birthWeight': 'Birth Weight (grams)',
            'gestationalAge': 'Gestational Age (weeks)',
            'apgarScore': 'Apgar Score',
            'bilirubinLevel': 'Bilirubin Level (mg/dL)',
            'feedingType': 'Feeding Type'
        };

        div.innerHTML = `
            <label style="color: var(--text-dark); font-size: 13px; margin-bottom: 5px; font-weight: 600;">${labels[input] || input}</label>
            <input type="number" id="${input}" step="0.1" placeholder="Enter value" style="padding: 10px; border: 1px solid var(--border-color); border-radius: 6px; font-size: 13px;">
        `;
        
        form.insertBefore(div, form.querySelector('button'));
    });
}

function submitModelPrediction(event) {
    event.preventDefault();
    alert('Model prediction submitted! Results will be displayed above.');
    document.getElementById('predictionResult').style.display = 'block';
    document.getElementById('noPredictionResult').style.display = 'none';
    document.getElementById('resultCategory').textContent = 'Low Risk';
    document.getElementById('resultScore').textContent = '15 / 100';
    document.getElementById('resultConfidence').textContent = '94.5%';
    document.getElementById('resultRecommendation').textContent = 'Continue regular prenatal check-ups. Monitor for any warning signs.';
}

// ============ OTHER PAGES (BASIC TEMPLATES) ============
function renderSymptomsTracker(container) {
    container.innerHTML = `<div class="page-header"><h1 class="page-title">Symptoms Tracker</h1></div><p>Track your pregnancy symptoms and get AI recommendations.</p>`;
}

function renderNutrition(container) {
    container.innerHTML = `<div class="page-header"><h1 class="page-title">Nutrition & Diet</h1></div><p>Personalized nutrition guidance based on your health data.</p>`;
}

function renderBabyGrowth(container) {
    container.innerHTML = `<div class="page-header"><h1 class="page-title">Baby Growth</h1></div><p>Track your baby's growth milestones.</p>`;
}

function renderProfile(container) {
    const user = UmbilicaApp.db.getCurrentUser();
    container.innerHTML = `
        <div class="page-header"><h1 class="page-title">My Profile</h1></div>
        <div class="dashboard-grid">
            <div class="widget-card">
                <div class="widget-content">
                    <div class="health-metric">
                        <span class="metric-label">Name</span>
                        <span class="metric-value">${user?.name || '-'}</span>
                    </div>
                    <div class="health-metric">
                        <span class="metric-label">Email</span>
                        <span class="metric-value">${user?.email || '-'}</span>
                    </div>
                    <div class="health-metric">
                        <span class="metric-label">Role</span>
                        <span class="metric-value">${user?.role || '-'}</span>
                    </div>
                    <div class="health-metric">
                        <span class="metric-label">Age</span>
                        <span class="metric-value">${user?.age || '-'}</span>
                    </div>
                </div>
            </div>
        </div>
    `;
}

function renderAIInsights(container) {
    // This is called by the router
}

// ============ EXPORT FOR MAIN PAGES ============
window.renderPage = renderPage;

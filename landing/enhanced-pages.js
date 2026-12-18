// ============ ENHANCED PAGES WITH INLINE DATA ============

// ============ NUTRITION & DIET PAGE ============
function renderNutritionPage(container) {
    container.innerHTML = `
        <div class="page-header">
            <h1 class="page-title">Nutrition & Diet</h1>
            <p class="page-subtitle">Personalized nutrition guidance for healthy pregnancy</p>
        </div>

        <div class="dashboard-grid">
            <!-- Daily Nutrition Summary -->
            <div class="widget-card" onclick="showDetails('nutrition-summary', event)">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon pink"><i class="fas fa-chart-pie"></i></div>
                        Today's Nutrition
                    </div>
                </div>
                <div class="widget-content">
                    <div class="health-metric">
                        <span class="metric-label">Calories Consumed</span>
                        <span class="metric-value">1850 / 2400 <span class="metric-unit">kcal</span></span>
                    </div>
                    <div class="health-metric">
                        <span class="metric-label">Protein</span>
                        <span class="metric-value">65g / 71g <span class="metric-unit">required</span></span>
                    </div>
                    <div class="health-metric">
                        <span class="metric-label">Iron</span>
                        <span class="metric-value">18mg / 27mg <span class="metric-unit">required</span></span>
                    </div>
                    <div class="health-metric">
                        <span class="metric-label">Calcium</span>
                        <span class="metric-value">950mg / 1000mg <span class="metric-unit">required</span></span>
                    </div>
                    <div class="progress-container">
                        <div class="progress-label">
                            <span>Daily Completion</span>
                            <span>77%</span>
                        </div>
                        <div class="progress-bar-custom">
                            <div class="progress-fill" style="width: 77%;"></div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Macronutrients Chart -->
            <div class="widget-card">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon blue"><i class="fas fa-doughnut"></i></div>
                        Macronutrient Breakdown
                    </div>
                </div>
                <div class="widget-content">
                    <svg viewBox="0 0 200 200" style="width: 100%; height: 200px; margin: 10px 0;">
                        <!-- Pie chart segments -->
                        <circle cx="100" cy="100" r="80" fill="none" stroke="#ff6b9d" stroke-width="40" stroke-dasharray="150.8 502.65" stroke-dashoffset="0"/>
                        <circle cx="100" cy="100" r="80" fill="none" stroke="#2196f3" stroke-width="40" stroke-dasharray="150.8 502.65" stroke-dashoffset="-150.8"/>
                        <circle cx="100" cy="100" r="80" fill="none" stroke="#4caf50" stroke-width="40" stroke-dasharray="200.4 502.65" stroke-dashoffset="-301.6"/>
                        <text x="100" y="110" text-anchor="middle" font-size="20" font-weight="bold" fill="#ff6b9d">50%</text>
                    </svg>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 10px; margin-top: 15px;">
                        <div style="padding: 10px; background: var(--lighter-pink); border-radius: 8px; text-align: center;">
                            <div style="font-size: 12px; color: var(--text-light);">Carbs</div>
                            <div style="font-size: 16px; font-weight: 700; color: var(--primary-pink);">50%</div>
                        </div>
                        <div style="padding: 10px; background: #e3f2fd; border-radius: 8px; text-align: center;">
                            <div style="font-size: 12px; color: var(--text-light);">Protein</div>
                            <div style="font-size: 16px; font-weight: 700; color: #2196f3;">30%</div>
                        </div>
                        <div style="padding: 10px; background: #e8f5e9; border-radius: 8px; text-align: center;">
                            <div style="font-size: 12px; color: var(--text-light);">Fats</div>
                            <div style="font-size: 16px; font-weight: 700; color: #4caf50;">20%</div>
                        </div>
                        <div style="padding: 10px; background: #ffe0b2; border-radius: 8px; text-align: center;">
                            <div style="font-size: 12px; color: var(--text-light);">Fiber</div>
                            <div style="font-size: 16px; font-weight: 700; color: #ff9800;">8g</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Recommended Foods -->
            <div class="widget-card" onclick="showDetails('recommended-foods', event)">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon green"><i class="fas fa-apple-alt"></i></div>
                        Recommended Foods Today
                    </div>
                </div>
                <div class="widget-content">
                    <div style="display: grid; gap: 10px;">
                        <div style="padding: 12px; background: var(--lighter-pink); border-radius: 8px; border-left: 4px solid var(--primary-pink);">
                            <div style="font-size: 13px; font-weight: 600; color: var(--primary-pink);">🥬 Leafy Greens</div>
                            <div style="font-size: 12px; color: var(--text-light); margin-top: 4px;">Iron-rich foods for healthy blood</div>
                            <div style="font-size: 11px; color: var(--text-dark); margin-top: 6px;">Spinach, kale, broccoli</div>
                        </div>
                        <div style="padding: 12px; background: #fff3e0; border-radius: 8px; border-left: 4px solid #ff9800;">
                            <div style="font-size: 13px; font-weight: 600; color: #e65100;">🥛 Dairy Products</div>
                            <div style="font-size: 12px; color: var(--text-light); margin-top: 4px;">Calcium for baby's bones</div>
                            <div style="font-size: 11px; color: var(--text-dark); margin-top: 6px;">Milk, yogurt, cheese</div>
                        </div>
                        <div style="padding: 12px; background: #e8f5e9; border-radius: 8px; border-left: 4px solid #4caf50;">
                            <div style="font-size: 13px; font-weight: 600; color: #2e7d32;">🍗 Protein Sources</div>
                            <div style="font-size: 12px; color: var(--text-light); margin-top: 4px;">Build baby's muscles & tissues</div>
                            <div style="font-size: 11px; color: var(--text-dark); margin-top: 6px;">Chicken, fish, eggs, beans</div>
                        </div>
                        <div style="padding: 12px; background: #e3f2fd; border-radius: 8px; border-left: 4px solid #2196f3;">
                            <div style="font-size: 13px; font-weight: 600; color: #1565c0;">🥕 Colorful Vegetables</div>
                            <div style="font-size: 12px; color: var(--text-light); margin-top: 4px;">Rich in vitamins & antioxidants</div>
                            <div style="font-size: 11px; color: var(--text-dark); margin-top: 6px;">Carrots, bell peppers, tomatoes</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Meal Plan -->
            <div class="widget-card" style="grid-column: 1 / -1;">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon orange"><i class="fas fa-utensils"></i></div>
                        Today's Meal Plan
                    </div>
                </div>
                <div class="widget-content">
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px;">
                        <!-- Breakfast -->
                        <div style="padding: 15px; background: var(--lighter-pink); border-radius: 10px;">
                            <div style="font-size: 14px; font-weight: 700; color: var(--primary-pink); margin-bottom: 10px;">🌅 Breakfast (7:00 AM)</div>
                            <div style="font-size: 12px; color: var(--text-dark); line-height: 1.6;">
                                • Oatmeal with berries<br>
                                • Whole grain toast with almond butter<br>
                                • Orange juice<br>
                                <strong style="color: var(--primary-pink);">Calories: 350 kcal</strong>
                            </div>
                        </div>

                        <!-- Mid-Morning Snack -->
                        <div style="padding: 15px; background: #fff3e0; border-radius: 10px;">
                            <div style="font-size: 14px; font-weight: 700; color: #e65100; margin-bottom: 10px;">🍎 Snack (10:00 AM)</div>
                            <div style="font-size: 12px; color: var(--text-dark); line-height: 1.6;">
                                • Greek yogurt (200ml)<br>
                                • Almonds (handful)<br>
                                • Apple<br>
                                <strong style="color: #e65100;">Calories: 220 kcal</strong>
                            </div>
                        </div>

                        <!-- Lunch -->
                        <div style="padding: 15px; background: #e8f5e9; border-radius: 10px;">
                            <div style="font-size: 14px; font-weight: 700; color: #2e7d32; margin-bottom: 10px;">🍽️ Lunch (1:00 PM)</div>
                            <div style="font-size: 12px; color: var(--text-dark); line-height: 1.6;">
                                • Grilled salmon (150g)<br>
                                • Brown rice with vegetables<br>
                                • Mixed salad<br>
                                <strong style="color: #2e7d32;">Calories: 450 kcal</strong>
                            </div>
                        </div>

                        <!-- Afternoon Snack -->
                        <div style="padding: 15px; background: #e3f2fd; border-radius: 10px;">
                            <div style="font-size: 14px; font-weight: 700; color: #1565c0; margin-bottom: 10px;">🥤 Snack (4:00 PM)</div>
                            <div style="font-size: 12px; color: var(--text-dark); line-height: 1.6;">
                                • Milk (glass)<br>
                                • Whole wheat crackers<br>
                                • Cheese slice<br>
                                <strong style="color: #1565c0;">Calories: 180 kcal</strong>
                            </div>
                        </div>

                        <!-- Dinner -->
                        <div style="padding: 15px; background: #f3e5f5; border-radius: 10px;">
                            <div style="font-size: 14px; font-weight: 700; color: #6a1b9a; margin-bottom: 10px;">🍲 Dinner (7:00 PM)</div>
                            <div style="font-size: 12px; color: var(--text-dark); line-height: 1.6;">
                                • Chicken breast (120g)<br>
                                • Sweet potato<br>
                                • Steamed broccoli<br>
                                <strong style="color: #6a1b9a;">Calories: 400 kcal</strong>
                            </div>
                        </div>

                        <!-- Evening Snack -->
                        <div style="padding: 15px; background: #ffe0b2; border-radius: 10px;">
                            <div style="font-size: 14px; font-weight: 700; color: #e65100; margin-bottom: 10px;">🥛 Evening (9:00 PM)</div>
                            <div style="font-size: 12px; color: var(--text-dark); line-height: 1.6;">
                                • Warm milk with honey<br>
                                • Whole grain biscuit<br>
                                <br>
                                <strong style="color: #e65100;">Calories: 150 kcal</strong>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Nutritional Tips -->
            <div class="widget-card" style="grid-column: 1 / -1;">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon pink"><i class="fas fa-lightbulb"></i></div>
                        Pregnancy Nutrition Tips
                    </div>
                </div>
                <div class="widget-content">
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 15px;">
                        <div style="padding: 15px; background: var(--lighter-pink); border-radius: 10px;">
                            <div style="font-size: 13px; font-weight: 700; color: var(--primary-pink); margin-bottom: 8px;">💊 Prenatal Vitamins</div>
                            <div style="font-size: 12px; color: var(--text-dark); line-height: 1.5;">Take daily prenatal vitamins with folic acid (400mcg) and iron (27mg) to support baby's development and prevent deficiencies.</div>
                        </div>
                        <div style="padding: 15px; background: #fff3e0; border-radius: 10px;">
                            <div style="font-size: 13px; font-weight: 700; color: #e65100; margin-bottom: 8px;">💧 Stay Hydrated</div>
                            <div style="font-size: 12px; color: var(--text-dark); line-height: 1.5;">Drink 8-10 glasses (64-80 oz) of water daily. Proper hydration prevents dehydration and supports amniotic fluid production.</div>
                        </div>
                        <div style="padding: 15px; background: #e8f5e9; border-radius: 10px;">
                            <div style="font-size: 13px; font-weight: 700; color: #2e7d32; margin-bottom: 8px;">🚫 Avoid These</div>
                            <div style="font-size: 12px; color: var(--text-dark); line-height: 1.5;">Skip raw fish, undercooked meat, unpasteurized dairy, high-mercury fish, and caffeine to protect your baby.</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ============ MENTAL WELLNESS PAGE ============
function renderMentalWellnessPage(container) {
    container.innerHTML = `
        <div class="page-header">
            <h1 class="page-title">Mental Wellness</h1>
            <p class="page-subtitle">Your mental health matters during pregnancy</p>
        </div>

        <div class="dashboard-grid">
            <!-- Mood Check-in -->
            <div class="widget-card">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon pink"><i class="fas fa-heart"></i></div>
                        How are you feeling today?
                    </div>
                </div>
                <div class="widget-content">
                    <div style="display: grid; grid-template-columns: repeat(5, 1fr); gap: 10px; margin: 15px 0;">
                        <button style="padding: 15px; background: var(--lighter-pink); border: 2px solid var(--primary-pink); border-radius: 10px; cursor: pointer; font-size: 24px; transition: all 0.3s;" onclick="this.style.transform='scale(1.1)'">😢</button>
                        <button style="padding: 15px; background: #fff3e0; border: 1px solid var(--border-color); border-radius: 10px; cursor: pointer; font-size: 24px; transition: all 0.3s;" onclick="this.style.transform='scale(1.1)'">😕</button>
                        <button style="padding: 15px; background: #e8f5e9; border: 1px solid var(--border-color); border-radius: 10px; cursor: pointer; font-size: 24px; transition: all 0.3s;" onclick="this.style.transform='scale(1.1)'">😐</button>
                        <button style="padding: 15px; background: #e3f2fd; border: 1px solid var(--border-color); border-radius: 10px; cursor: pointer; font-size: 24px; transition: all 0.3s;" onclick="this.style.transform='scale(1.1)'">🙂</button>
                        <button style="padding: 15px; background: #f3e5f5; border: 1px solid var(--border-color); border-radius: 10px; cursor: pointer; font-size: 24px; transition: all 0.3s;" onclick="this.style.transform='scale(1.1)'">😄</button>
                    </div>
                    <div style="text-align: center; font-size: 12px; color: var(--text-light);">Last mood: 😊 Happy (Today 2:30 PM)</div>
                </div>
            </div>

            <!-- Today's Quote -->
            <div class="widget-card">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon orange"><i class="fas fa-quote-left"></i></div>
                        Daily Inspiration
                    </div>
                </div>
                <div class="widget-content">
                    <div style="padding: 20px; background: linear-gradient(135deg, var(--lighter-pink) 0%, #ffd4e5 100%); border-radius: 10px; text-align: center;">
                        <p style="margin: 0; font-size: 16px; font-weight: 600; color: var(--primary-pink); line-height: 1.6; margin-bottom: 15px;">
                            "You are growing a human, which is so cool. You are amazing, and don't forget to be kind to yourself."
                        </p>
                        <div style="font-size: 12px; color: var(--text-light);">— Anonymous Mother</div>
                    </div>
                </div>
            </div>

            <!-- Connect with Psychologist -->
            <div class="widget-card" onclick="showDetails('psychologist-connection', event)">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon blue"><i class="fas fa-user-tie"></i></div>
                        Professional Support
                    </div>
                </div>
                <div class="widget-content">
                    <div style="padding: 15px; background: #e3f2fd; border-radius: 10px; margin-bottom: 12px;">
                        <div style="font-size: 13px; font-weight: 600; color: #1565c0; margin-bottom: 4px;">👨‍⚕️ Dr. Michael Brown, PhD</div>
                        <div style="font-size: 11px; color: var(--text-light); margin-bottom: 8px;">Perinatal Psychologist</div>
                        <div style="display: flex; gap: 8px; margin-top: 8px;">
                            <button style="padding: 6px 12px; background: #1565c0; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 11px;">📞 Call</button>
                            <button style="padding: 6px 12px; background: #1565c0; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 11px;">💬 Video Chat</button>
                            <button style="padding: 6px 12px; background: #1565c0; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 11px;">📧 Email</button>
                        </div>
                    </div>
                    <div style="padding: 15px; background: #e8f5e9; border-radius: 10px;">
                        <div style="font-size: 13px; font-weight: 600; color: #2e7d32; margin-bottom: 4px;">👩‍⚕️ Dr. Sarah Johnson, LCSW</div>
                        <div style="font-size: 11px; color: var(--text-light); margin-bottom: 8px;">Licensed Clinical Social Worker</div>
                        <div style="display: flex; gap: 8px; margin-top: 8px;">
                            <button style="padding: 6px 12px; background: #2e7d32; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 11px;">📞 Call</button>
                            <button style="padding: 6px 12px; background: #2e7d32; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 11px;">💬 Video Chat</button>
                            <button style="padding: 6px 12px; background: #2e7d32; color: white; border: none; border-radius: 6px; cursor: pointer; font-size: 11px;">📧 Email</button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Good Mood Activities -->
            <div class="widget-card" style="grid-column: 1 / -1;">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon pink"><i class="fas fa-smile"></i></div>
                        Good Mood Activities
                    </div>
                </div>
                <div class="widget-content">
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 15px;">
                        <!-- Games -->
                        <div style="padding: 15px; background: var(--lighter-pink); border-radius: 10px; cursor: pointer; text-align: center;" onclick="showDetails('games', event)">
                            <div style="font-size: 32px; margin-bottom: 8px;">🎮</div>
                            <div style="font-size: 13px; font-weight: 600; color: var(--primary-pink);">Relaxing Games</div>
                            <div style="font-size: 11px; color: var(--text-light); margin-top: 4px;">Puzzle, Memory, Drawing</div>
                        </div>

                        <!-- Calming Videos -->
                        <div style="padding: 15px; background: #e3f2fd; border-radius: 10px; cursor: pointer; text-align: center;" onclick="showDetails('videos', event)">
                            <div style="font-size: 32px; margin-bottom: 8px;">🎥</div>
                            <div style="font-size: 13px; font-weight: 600; color: #1565c0;">Calming Videos</div>
                            <div style="font-size: 11px; color: var(--text-light); margin-top: 4px;">Meditation, Nature, Music</div>
                        </div>

                        <!-- Breathing Exercises -->
                        <div style="padding: 15px; background: #e8f5e9; border-radius: 10px; cursor: pointer; text-align: center;" onclick="showDetails('breathing', event)">
                            <div style="font-size: 32px; margin-bottom: 8px;">🫁</div>
                            <div style="font-size: 13px; font-weight: 600; color: #2e7d32;">Breathing</div>
                            <div style="font-size: 11px; color: var(--text-light); margin-top: 4px;">Guided breathing exercises</div>
                        </div>

                        <!-- Journaling -->
                        <div style="padding: 15px; background: #fff3e0; border-radius: 10px; cursor: pointer; text-align: center;" onclick="showDetails('journal', event)">
                            <div style="font-size: 32px; margin-bottom: 8px;">📔</div>
                            <div style="font-size: 13px; font-weight: 600; color: #e65100;">Journaling</div>
                            <div style="font-size: 11px; color: var(--text-light); margin-top: 4px;">Express your feelings</div>
                        </div>

                        <!-- Sleep Aids -->
                        <div style="padding: 15px; background: #f3e5f5; border-radius: 10px; cursor: pointer; text-align: center;" onclick="showDetails('sleep', event)">
                            <div style="font-size: 32px; margin-bottom: 8px;">😴</div>
                            <div style="font-size: 13px; font-weight: 600; color: #6a1b9a;">Sleep Aids</div>
                            <div style="font-size: 11px; color: var(--text-light); margin-top: 4px;">Lullabies, Sounds, Tips</div>
                        </div>

                        <!-- Affirmations -->
                        <div style="padding: 15px; background: #ffe0b2; border-radius: 10px; cursor: pointer; text-align: center;" onclick="showDetails('affirmations', event)">
                            <div style="font-size: 32px; margin-bottom: 8px;">💪</div>
                            <div style="font-size: 13px; font-weight: 600; color: #e65100;">Affirmations</div>
                            <div style="font-size: 11px; color: var(--text-light); margin-top: 4px;">Positive self-talk</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Mental Health Resources -->
            <div class="widget-card" style="grid-column: 1 / -1;">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon green"><i class="fas fa-hands-helping"></i></div>
                        Mental Health Resources
                    </div>
                </div>
                <div class="widget-content">
                    <div style="display: grid; gap: 12px;">
                        <div style="padding: 12px; background: var(--lighter-pink); border-radius: 8px; border-left: 4px solid var(--primary-pink);">
                            <div style="font-size: 13px; font-weight: 600; color: var(--primary-pink);">🆘 Perinatal Mental Health Hotline</div>
                            <div style="font-size: 11px; color: var(--text-dark);">1-800-PPD-MOMS (1-800-773-6667) • Available 24/7</div>
                        </div>
                        <div style="padding: 12px; background: #e3f2fd; border-radius: 8px; border-left: 4px solid #1565c0;">
                            <div style="font-size: 13px; font-weight: 600; color: #1565c0;">📚 Postpartum Support International</div>
                            <div style="font-size: 11px; color: var(--text-dark);">Visit: www.postpartum.net for support & resources</div>
                        </div>
                        <div style="padding: 12px; background: #e8f5e9; border-radius: 8px; border-left: 4px solid #2e7d32;">
                            <div style="font-size: 13px; font-weight: 600; color: #2e7d32;">👥 Support Groups</div>
                            <div style="font-size: 11px; color: var(--text-dark);">Weekly online & in-person meetings for expecting mothers</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ============ BABY GROWTH PAGE ============
function renderBabyGrowthPage(container) {
    container.innerHTML = `
        <div class="page-header">
            <h1 class="page-title">Baby Growth Tracker</h1>
            <p class="page-subtitle">Track your baby's development milestones</p>
        </div>

        <div class="dashboard-grid">
            <!-- Current Week Info -->
            <div class="widget-card" onclick="showDetails('week-28-info', event)">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon blue"><i class="fas fa-baby"></i></div>
                        Week 28 Development
                    </div>
                </div>
                <div class="widget-content">
                    <div class="health-metric">
                        <span class="metric-label">Baby's Size</span>
                        <span class="metric-value">Eggplant 🍆</span>
                    </div>
                    <div class="health-metric">
                        <span class="metric-label">Crown to Rump</span>
                        <span class="metric-value">24.8 <span class="metric-unit">cm</span></span>
                    </div>
                    <div class="health-metric">
                        <span class="metric-label">Weight</span>
                        <span class="metric-value">1200 <span class="metric-unit">grams</span></span>
                    </div>
                    <div class="health-metric">
                        <span class="metric-label">Days Until Birth</span>
                        <span class="metric-value">84 <span class="metric-unit">days</span></span>
                    </div>
                </div>
                <div class="progress-container">
                    <div class="progress-label">
                        <span>Pregnancy Progress</span>
                        <span>70%</span>
                    </div>
                    <div class="progress-bar-custom">
                        <div class="progress-fill" style="width: 70%;"></div>
                    </div>
                </div>
            </div>

            <!-- Growth Chart -->
            <div class="widget-card">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon pink"><i class="fas fa-chart-line"></i></div>
                        Growth Progress
                    </div>
                </div>
                <div class="widget-content">
                    <svg viewBox="0 0 400 250" style="width: 100%; height: 250px;">
                        <!-- Grid lines -->
                        <line x1="40" y1="200" x2="390" y2="200" stroke="#e0e0e0" stroke-width="1"/>
                        <line x1="40" y1="150" x2="390" y2="150" stroke="#e0e0e0" stroke-width="1"/>
                        <line x1="40" y1="100" x2="390" y2="100" stroke="#e0e0e0" stroke-width="1"/>
                        <line x1="40" y1="50" x2="390" y2="50" stroke="#e0e0e0" stroke-width="1"/>
                        
                        <!-- Y axis -->
                        <line x1="40" y1="30" x2="40" y2="210" stroke="#333" stroke-width="2"/>
                        <line x1="40" y1="210" x2="390" y2="210" stroke="#333" stroke-width="2"/>
                        
                        <!-- Data line (baby weight progression) -->
                        <polyline points="60,200 100,180 140,150 180,120 220,90 260,70 300,60 340,45" 
                                  fill="none" stroke="#ff6b9d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                        
                        <!-- Data points -->
                        <circle cx="60" cy="200" r="4" fill="#ff6b9d"/>
                        <circle cx="100" cy="180" r="4" fill="#ff6b9d"/>
                        <circle cx="140" cy="150" r="4" fill="#ff6b9d"/>
                        <circle cx="180" cy="120" r="4" fill="#ff6b9d"/>
                        <circle cx="220" cy="90" r="4" fill="#ff6b9d"/>
                        <circle cx="260" cy="70" r="4" fill="#ff6b9d"/>
                        <circle cx="300" cy="60" r="4" fill="#ff6b9d"/>
                        <circle cx="340" cy="45" r="4" fill="#ff6b9d"/>
                        
                        <!-- Labels -->
                        <text x="20" y="215" font-size="11" fill="#666">Wks</text>
                        <text x="50" y="230" font-size="10" fill="#666">12</text>
                        <text x="130" y="230" font-size="10" fill="#666">16</text>
                        <text x="210" y="230" font-size="10" fill="#666">20</text>
                        <text x="290" y="230" font-size="10" fill="#666">24</text>
                        <text x="350" y="230" font-size="10" fill="#666">28</text>
                    </svg>
                </div>
            </div>

            <!-- Milestone Checklist -->
            <div class="widget-card" style="grid-column: 1 / -1;">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon green"><i class="fas fa-flag"></i></div>
                        Development Milestones
                    </div>
                </div>
                <div class="widget-content">
                    <div style="display: grid; gap: 10px;">
                        <div style="display: flex; align-items: center; gap: 12px; padding: 10px; background: #e8f5e9; border-radius: 8px;">
                            <div style="font-size: 20px;">✅</div>
                            <div>
                                <div style="font-size: 13px; font-weight: 600; color: #2e7d32;">Eyes Open & Close</div>
                                <div style="font-size: 11px; color: var(--text-light);">Week 26 - Baby's eyes can now open</div>
                            </div>
                        </div>
                        <div style="display: flex; align-items: center; gap: 12px; padding: 10px; background: #e8f5e9; border-radius: 8px;">
                            <div style="font-size: 20px;">✅</div>
                            <div>
                                <div style="font-size: 13px; font-weight: 600; color: #2e7d32;">Responding to Sound</div>
                                <div style="font-size: 11px; color: var(--text-light);">Week 24 - Baby responds to loud noises</div>
                            </div>
                        </div>
                        <div style="display: flex; align-items: center; gap: 12px; padding: 10px; background: #e8f5e9; border-radius: 8px;">
                            <div style="font-size: 20px;">✅</div>
                            <div>
                                <div style="font-size: 13px; font-weight: 600; color: #2e7d32;">Regular Sleep Cycle</div>
                                <div style="font-size: 11px; color: var(--text-light);">Week 27 - Baby has sleep/wake cycle</div>
                            </div>
                        </div>
                        <div style="display: flex; align-items: center; gap: 12px; padding: 10px; background: var(--lighter-pink); border-radius: 8px;">
                            <div style="font-size: 20px;">📅</div>
                            <div>
                                <div style="font-size: 13px; font-weight: 600; color: var(--primary-pink);">Brain Rapidly Developing</div>
                                <div style="font-size: 11px; color: var(--text-light);">Week 28 - Current milestone</div>
                            </div>
                        </div>
                        <div style="display: flex; align-items: center; gap: 12px; padding: 10px; background: #fff3e0; border-radius: 8px;">
                            <div style="font-size: 20px;">⏳</div>
                            <div>
                                <div style="font-size: 13px; font-weight: 600; color: #e65100;">Survival Viability</div>
                                <div style="font-size: 11px; color: var(--text-light);">Week 28+ - Baby can survive outside with medical help</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Weekly Updates -->
            <div class="widget-card" style="grid-column: 1 / -1;">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon blue"><i class="fas fa-rss"></i></div>
                        Week 28 Highlights
                    </div>
                </div>
                <div class="widget-content">
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px;">
                        <div style="padding: 15px; background: var(--lighter-pink); border-radius: 10px;">
                            <div style="font-size: 13px; font-weight: 700; color: var(--primary-pink); margin-bottom: 8px;">🧠 Brain Development</div>
                            <div style="font-size: 12px; color: var(--text-dark); line-height: 1.5;">Baby's brain is making new connections rapidly. The cerebral cortex is becoming more complex with more convolutions.</div>
                        </div>
                        <div style="padding: 15px; background: #e3f2fd; border-radius: 10px;">
                            <div style="font-size: 13px; font-weight: 700; color: #1565c0; margin-bottom: 8px;">👀 Vision Development</div>
                            <div style="font-size: 12px; color: var(--text-dark); line-height: 1.5;">Baby's eyes are now more developed. While still sensitive to light, baby can perceive brightness and shadows.</div>
                        </div>
                        <div style="padding: 15px; background: #e8f5e9; border-radius: 10px;">
                            <div style="font-size: 13px; font-weight: 700; color: #2e7d32; margin-bottom: 8px;">💪 Muscle Development</div>
                            <div style="font-size: 12px; color: var(--text-dark); line-height: 1.5;">Baby's muscles are getting stronger. You may feel stronger, more energetic movements as baby practices kicking and punching.</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ============ VACCINATION PAGE ============
function renderVaccinationPage(container) {
    container.innerHTML = `
        <div class="page-header">
            <h1 class="page-title">Vaccination Schedule</h1>
            <p class="page-subtitle">Recommended vaccines for baby's health</p>
        </div>

        <div class="dashboard-grid">
            <!-- Prenatal Vaccinations -->
            <div class="widget-card" style="grid-column: 1 / -1;">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon pink"><i class="fas fa-syringe"></i></div>
                        Prenatal Vaccinations (For Mother)
                    </div>
                </div>
                <div class="widget-content">
                    <div style="display: grid; gap: 10px;">
                        <div style="padding: 12px; background: #e8f5e9; border-radius: 8px; border-left: 4px solid #4caf50; display: flex; justify-content: space-between; align-items: center;">
                            <div>
                                <div style="font-size: 13px; font-weight: 600; color: #2e7d32;">✅ Tdap Vaccine</div>
                                <div style="font-size: 11px; color: var(--text-light);">Protects baby from whooping cough • Done at Week 27-36</div>
                            </div>
                            <span style="font-size: 20px;">💉</span>
                        </div>
                        <div style="padding: 12px; background: #e8f5e9; border-radius: 8px; border-left: 4px solid #4caf50; display: flex; justify-content: space-between; align-items: center;">
                            <div>
                                <div style="font-size: 13px; font-weight: 600; color: #2e7d32;">✅ Flu Shot</div>
                                <div style="font-size: 11px; color: var(--text-light);">Annual flu vaccination safe during pregnancy</div>
                            </div>
                            <span style="font-size: 20px;">💉</span>
                        </div>
                        <div style="padding: 12px; background: var(--lighter-pink); border-radius: 8px; border-left: 4px solid var(--primary-pink); display: flex; justify-content: space-between; align-items: center;">
                            <div>
                                <div style="font-size: 13px; font-weight: 600; color: var(--primary-pink);">📅 RSV Vaccine</div>
                                <div style="font-size: 11px; color: var(--text-light);">New vaccine • Talk to doctor about eligibility</div>
                            </div>
                            <span style="font-size: 20px;">💉</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Newborn Vaccination Schedule -->
            <div class="widget-card" style="grid-column: 1 / -1;">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon blue"><i class="fas fa-calendar-check"></i></div>
                        Baby's Vaccination Schedule
                    </div>
                </div>
                <div class="widget-content">
                    <div style="display: grid; gap: 12px;">
                        <!-- Birth -->
                        <div style="padding: 15px; background: var(--lighter-pink); border-radius: 10px; border-left: 4px solid var(--primary-pink);">
                            <div style="font-size: 13px; font-weight: 700; color: var(--primary-pink); margin-bottom: 10px;">🏥 Birth (Hospital)</div>
                            <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">Hep B #1</span>
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">Vitamin K</span>
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">Eye Drops</span>
                            </div>
                        </div>

                        <!-- 2 Months -->
                        <div style="padding: 15px; background: #e3f2fd; border-radius: 10px; border-left: 4px solid #1565c0;">
                            <div style="font-size: 13px; font-weight: 700; color: #1565c0; margin-bottom: 10px;">📅 2 Months</div>
                            <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">Hep B #2</span>
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">DTaP #1</span>
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">IPV #1</span>
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">Hib #1</span>
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">PCV13 #1</span>
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">RV #1</span>
                            </div>
                        </div>

                        <!-- 4 Months -->
                        <div style="padding: 15px; background: #e8f5e9; border-radius: 10px; border-left: 4px solid #2e7d32;">
                            <div style="font-size: 13px; font-weight: 700; color: #2e7d32; margin-bottom: 10px;">📅 4 Months</div>
                            <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">DTaP #2</span>
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">IPV #2</span>
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">Hib #2</span>
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">PCV13 #2</span>
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">RV #2</span>
                            </div>
                        </div>

                        <!-- 6 Months -->
                        <div style="padding: 15px; background: #fff3e0; border-radius: 10px; border-left: 4px solid #ff9800;">
                            <div style="font-size: 13px; font-weight: 700; color: #e65100; margin-bottom: 10px;">📅 6 Months</div>
                            <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">Hep B #3</span>
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">DTaP #3</span>
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">IPV #3</span>
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">Hib #3</span>
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">PCV13 #3</span>
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">RV #3</span>
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">Flu #1</span>
                            </div>
                        </div>

                        <!-- 12-15 Months -->
                        <div style="padding: 15px; background: #f3e5f5; border-radius: 10px; border-left: 4px solid #9c27b0;">
                            <div style="font-size: 13px; font-weight: 700; color: #6a1b9a; margin-bottom: 10px;">📅 12-15 Months</div>
                            <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">Hib #4</span>
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">PCV13 #4</span>
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">MMR #1</span>
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">Varicella #1</span>
                            </div>
                        </div>

                        <!-- 18 Months -->
                        <div style="padding: 15px; background: #ffe0b2; border-radius: 10px; border-left: 4px solid #ff9800;">
                            <div style="font-size: 13px; font-weight: 700; color: #e65100; margin-bottom: 10px;">📅 18 Months</div>
                            <div style="display: flex; flex-wrap: wrap; gap: 8px;">
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">DTaP #4</span>
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">IPV #4</span>
                                <span style="padding: 6px 10px; background: white; border-radius: 20px; font-size: 11px; font-weight: 600;">Hep B #4</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Important Notes -->
            <div class="widget-card" style="grid-column: 1 / -1;">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon pink"><i class="fas fa-info-circle"></i></div>
                        Important Information
                    </div>
                </div>
                <div class="widget-content">
                    <div style="display: grid; gap: 12px;">
                        <div style="padding: 12px; background: var(--lighter-pink); border-radius: 8px;">
                            <div style="font-size: 13px; font-weight: 600; color: var(--primary-pink); margin-bottom: 4px;">✅ Vaccines are Safe</div>
                            <div style="font-size: 12px; color: var(--text-dark);">All recommended vaccines have been rigorously tested and are proven safe and effective for babies.</div>
                        </div>
                        <div style="padding: 12px; background: #e3f2fd; border-radius: 8px;">
                            <div style="font-size: 13px; font-weight: 600; color: #1565c0; margin-bottom: 4px;">📋 Keep Records</div>
                            <div style="font-size: 12px; color: var(--text-dark);">Keep track of your baby's vaccination record. You'll need it for school enrollment.</div>
                        </div>
                        <div style="padding: 12px; background: #e8f5e9; border-radius: 8px;">
                            <div style="font-size: 13px; font-weight: 600; color: #2e7d32; margin-bottom: 4px;">🤔 Questions?</div>
                            <div style="font-size: 12px; color: var(--text-dark);">Talk to your pediatrician about any concerns. They can explain benefits and answer all your questions.</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ============ NEONATAL HEALTH PAGE ============
function renderNeonatalHealthPage(container) {
    container.innerHTML = `
        <div class="page-header">
            <h1 class="page-title">Neonatal Health Monitoring</h1>
            <p class="page-subtitle">Preparing for your baby's first weeks</p>
        </div>

        <div class="dashboard-grid">
            <!-- Health Screening Tests -->
            <div class="widget-card" style="grid-column: 1 / -1;">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon pink"><i class="fas fa-flask"></i></div>
                        Newborn Screening Tests
                    </div>
                </div>
                <div class="widget-content">
                    <div style="display: grid; gap: 12px;">
                        <div style="padding: 15px; background: var(--lighter-pink); border-radius: 10px;">
                            <div style="display: flex; justify-content: space-between; align-items: start;">
                                <div>
                                    <div style="font-size: 13px; font-weight: 700; color: var(--primary-pink); margin-bottom: 6px;">🩸 Blood Spot Screening</div>
                                    <div style="font-size: 12px; color: var(--text-dark); line-height: 1.5; margin-bottom: 8px;">Tests for 50+ metabolic and genetic disorders that can be treated early</div>
                                    <div style="font-size: 11px; color: var(--text-light);">When: 24-48 hours after birth</div>
                                </div>
                                <span style="font-size: 20px;">✓</span>
                            </div>
                        </div>

                        <div style="padding: 15px; background: #e3f2fd; border-radius: 10px;">
                            <div style="display: flex; justify-content: space-between; align-items: start;">
                                <div>
                                    <div style="font-size: 13px; font-weight: 700; color: #1565c0; margin-bottom: 6px;">👂 Hearing Screen</div>
                                    <div style="font-size: 12px; color: var(--text-dark); line-height: 1.5; margin-bottom: 8px;">Detects hearing loss early so baby can get help immediately</div>
                                    <div style="font-size: 11px; color: var(--text-light);">When: Before hospital discharge</div>
                                </div>
                                <span style="font-size: 20px;">✓</span>
                            </div>
                        </div>

                        <div style="padding: 15px; background: #e8f5e9; border-radius: 10px;">
                            <div style="display: flex; justify-content: space-between; align-items: start;">
                                <div>
                                    <div style="font-size: 13px; font-weight: 700; color: #2e7d32; margin-bottom: 6px;">❤️ Critical Congenital Heart Disease Screening</div>
                                    <div style="font-size: 12px; color: var(--text-dark); line-height: 1.5; margin-bottom: 8px;">Uses pulse oximetry to detect heart defects before symptoms appear</div>
                                    <div style="font-size: 11px; color: var(--text-light);">When: 24 hours after birth</div>
                                </div>
                                <span style="font-size: 20px;">✓</span>
                            </div>
                        </div>

                        <div style="padding: 15px; background: #fff3e0; border-radius: 10px;">
                            <div style="display: flex; justify-content: space-between; align-items: start;">
                                <div>
                                    <div style="font-size: 13px; font-weight: 700; color: #e65100; margin-bottom: 6px;">👁️ Vision Screening</div>
                                    <div style="font-size: 12px; color: var(--text-dark); line-height: 1.5; margin-bottom: 8px;">Checks for cataracts, retinopathy of prematurity, and other eye conditions</div>
                                    <div style="font-size: 11px; color: var(--text-light);">When: Before discharge (especially for preemies)</div>
                                </div>
                                <span style="font-size: 20px;">✓</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Vital Signs Monitoring -->
            <div class="widget-card">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon blue"><i class="fas fa-heartbeat"></i></div>
                        Normal Vital Signs
                    </div>
                </div>
                <div class="widget-content">
                    <div class="health-metric">
                        <span class="metric-label">Heart Rate</span>
                        <span class="metric-value">120-160 <span class="metric-unit">bpm</span></span>
                    </div>
                    <div class="health-metric">
                        <span class="metric-label">Respiratory Rate</span>
                        <span class="metric-value">30-60 <span class="metric-unit">breaths/min</span></span>
                    </div>
                    <div class="health-metric">
                        <span class="metric-label">Temperature</span>
                        <span class="metric-value">36.5-37.5 <span class="metric-unit">°C</span></span>
                    </div>
                    <div class="health-metric">
                        <span class="metric-label">Blood Pressure</span>
                        <span class="metric-value">50-70/25-45 <span class="metric-unit">mmHg</span></span>
                    </div>
                    <div class="health-metric">
                        <span class="metric-label">Weight at Birth</span>
                        <span class="metric-value">2500-4000 <span class="metric-unit">grams</span></span>
                    </div>
                </div>
            </div>

            <!-- Feeding Guide -->
            <div class="widget-card">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon green"><i class="fas fa-bottle"></i></div>
                        Feeding Schedule
                    </div>
                </div>
                <div class="widget-content">
                    <div style="padding: 12px; background: var(--lighter-pink); border-radius: 8px; margin-bottom: 10px;">
                        <div style="font-size: 13px; font-weight: 600; color: var(--primary-pink); margin-bottom: 6px;">🍼 First Week</div>
                        <div style="font-size: 12px; color: var(--text-dark);">Nurse or bottle feed 8-12 times per 24 hours (every 2-3 hours)</div>
                    </div>
                    <div style="padding: 12px; background: #e3f2fd; border-radius: 8px;">
                        <div style="font-size: 13px; font-weight: 600; color: #1565c0; margin-bottom: 6px;">📅 After First Week</div>
                        <div style="font-size: 12px; color: var(--text-dark);">Gradually move to 8 feedings per 24 hours as baby's stomach capacity increases</div>
                    </div>
                </div>
            </div>

            <!-- Sleep & Jaundice -->
            <div class="widget-card" style="grid-column: 1 / -1;">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon pink"><i class="fas fa-moon"></i></div>
                        Sleep, Jaundice & Warning Signs
                    </div>
                </div>
                <div class="widget-content">
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 15px;">
                        <div style="padding: 15px; background: #f3e5f5; border-radius: 10px;">
                            <div style="font-size: 13px; font-weight: 700; color: #6a1b9a; margin-bottom: 8px;">😴 Sleep Pattern</div>
                            <ul style="margin: 0; padding-left: 20px; font-size: 12px; color: var(--text-dark); line-height: 1.6;">
                                <li>Newborns sleep 16-20 hours/day</li>
                                <li>Often sleep in short bursts</li>
                                <li>Wake for feeding, diaper changes</li>
                                <li>Gradually develop sleep-wake cycle</li>
                            </ul>
                        </div>

                        <div style="padding: 15px; background: #ffe0b2; border-radius: 10px;">
                            <div style="font-size: 13px; font-weight: 700; color: #e65100; margin-bottom: 8px;">💛 Jaundice</div>
                            <ul style="margin: 0; padding-left: 20px; font-size: 12px; color: var(--text-dark); line-height: 1.6;">
                                <li>Yellowing of skin/eyes (50% of babies)</li>
                                <li>Usually appears day 2-3 of life</li>
                                <li>Often improves with feeding</li>
                                <li>Report to doctor if severe</li>
                            </ul>
                        </div>

                        <div style="padding: 15px; background: #ffebee; border-radius: 10px;">
                            <div style="font-size: 13px; font-weight: 700; color: #c62828; margin-bottom: 8px;">🚨 Warning Signs</div>
                            <ul style="margin: 0; padding-left: 20px; font-size: 12px; color: var(--text-dark); line-height: 1.6;">
                                <li>Not feeding well or difficulty latching</li>
                                <li>Extreme lethargy or not waking for feeds</li>
                                <li>Fever or hypothermia</li>
                                <li>Difficulty breathing or blue lips</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <!-- First Doctor Visit -->
            <div class="widget-card" style="grid-column: 1 / -1;">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon blue"><i class="fas fa-calendar-check"></i></div>
                        Follow-up Visits
                    </div>
                </div>
                <div class="widget-content">
                    <div style="display: grid; gap: 10px;">
                        <div style="padding: 12px; background: var(--lighter-pink); border-radius: 8px; border-left: 4px solid var(--primary-pink);">
                            <div style="font-size: 13px; font-weight: 600; color: var(--primary-pink);">1st Visit: 3-5 days after discharge</div>
                            <div style="font-size: 11px; color: var(--text-dark); margin-top: 4px;">Check weight, feeding, jaundice, umbilical cord healing</div>
                        </div>
                        <div style="padding: 12px; background: #e3f2fd; border-radius: 8px; border-left: 4px solid #1565c0;">
                            <div style="font-size: 13px; font-weight: 600; color: #1565c0;">2nd Visit: 1-2 weeks old</div>
                            <div style="font-size: 11px; color: var(--text-dark); margin-top: 4px;">Weight check, feeding assessment, vitamin K injection if needed</div>
                        </div>
                        <div style="padding: 12px; background: #e8f5e9; border-radius: 8px; border-left: 4px solid #2e7d32;">
                            <div style="font-size: 13px; font-weight: 600; color: #2e7d32;">3rd Visit: 2-4 weeks old</div>
                            <div style="font-size: 11px; color: var(--text-dark); margin-top: 4px;">Full physical exam, first vaccines, development check</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ============ WATCH INSIGHTS PAGE ============
function renderWatchInsightsPage(container) {
    container.innerHTML = `
        <div class="page-header">
            <h1 class="page-title">Watch Insights & Live Readings</h1>
            <p class="page-subtitle">Real-time health data from your wearable device</p>
        </div>

        <div class="dashboard-grid">
            <!-- Current Readings -->
            <div class="widget-card">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon pink"><i class="fas fa-watch"></i></div>
                        Live Readings
                    </div>
                </div>
                <div class="widget-content">
                    <div class="health-metric">
                        <span class="metric-label">Heart Rate</span>
                        <span class="metric-value">78 <span class="metric-unit">bpm</span></span>
                    </div>
                    <div class="health-metric">
                        <span class="metric-label">Blood Oxygen (SpO2)</span>
                        <span class="metric-value">98% <span class="metric-unit">✓</span></span>
                    </div>
                    <div class="health-metric">
                        <span class="metric-label">Steps Today</span>
                        <span class="metric-value">8,432 <span class="metric-unit">steps</span></span>
                    </div>
                    <div class="health-metric">
                        <span class="metric-label">Calories Burned</span>
                        <span class="metric-value">2,145 <span class="metric-unit">kcal</span></span>
                    </div>
                    <div class="health-metric">
                        <span class="metric-label">Last Updated</span>
                        <span class="metric-value">Just now <span class="metric-unit">🔄</span></span>
                    </div>
                </div>
            </div>

            <!-- Heart Rate Chart -->
            <div class="widget-card">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon blue"><i class="fas fa-heartbeat"></i></div>
                        Heart Rate Trend (24h)
                    </div>
                </div>
                <div class="widget-content">
                    <svg viewBox="0 0 400 200" style="width: 100%; height: 150px;">
                        <!-- Grid -->
                        <line x1="40" y1="30" x2="40" y2="180" stroke="#333" stroke-width="2"/>
                        <line x1="40" y1="180" x2="390" y2="180" stroke="#333" stroke-width="2"/>
                        
                        <!-- Data line -->
                        <polyline points="50,150 80,120 110,140 140,100 170,110 200,130 230,95 260,105 290,125 320,100 350,110 380,120" 
                                  fill="none" stroke="#ff6b9d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                        
                        <!-- Data points -->
                        <circle cx="50" cy="150" r="3" fill="#ff6b9d"/>
                        <circle cx="80" cy="120" r="3" fill="#ff6b9d"/>
                        <circle cx="110" cy="140" r="3" fill="#ff6b9d"/>
                        <circle cx="140" cy="100" r="3" fill="#ff6b9d"/>
                        <circle cx="170" cy="110" r="3" fill="#ff6b9d"/>
                        <circle cx="200" cy="130" r="3" fill="#ff6b9d"/>
                        <circle cx="230" cy="95" r="3" fill="#ff6b9d"/>
                        <circle cx="260" cy="105" r="3" fill="#ff6b9d"/>
                        <circle cx="290" cy="125" r="3" fill="#ff6b9d"/>
                        <circle cx="320" cy="100" r="3" fill="#ff6b9d"/>
                        <circle cx="350" cy="110" r="3" fill="#ff6b9d"/>
                        <circle cx="380" cy="120" r="3" fill="#ff6b9d"/>
                        
                        <!-- Y-axis labels -->
                        <text x="15" y="185" font-size="10" fill="#666">60</text>
                        <text x="15" y="105" font-size="10" fill="#666">100</text>
                        <text x="15" y="35" font-size="10" fill="#666">140</text>
                    </svg>
                    <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; margin-top: 15px; text-align: center;">
                        <div>
                            <div style="font-size: 11px; color: var(--text-light);">Min</div>
                            <div style="font-size: 14px; font-weight: 700; color: #2196f3;">62</div>
                        </div>
                        <div>
                            <div style="font-size: 11px; color: var(--text-light);">Avg</div>
                            <div style="font-size: 14px; font-weight: 700; color: var(--primary-pink);">78</div>
                        </div>
                        <div>
                            <div style="font-size: 11px; color: var(--text-light);">Max</div>
                            <div style="font-size: 14px; font-weight: 700; color: #ff9800;">125</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- SpO2 Chart -->
            <div class="widget-card">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon pink"><i class="fas fa-lungs"></i></div>
                        Blood Oxygen (SpO2) Trend
                    </div>
                </div>
                <div class="widget-content">
                    <svg viewBox="0 0 400 200" style="width: 100%; height: 150px;">
                        <!-- Grid -->
                        <line x1="40" y1="30" x2="40" y2="180" stroke="#333" stroke-width="2"/>
                        <line x1="40" y1="180" x2="390" y2="180" stroke="#333" stroke-width="2"/>
                        
                        <!-- Normal range box -->
                        <rect x="40" y="60" width="350" height="30" fill="#e8f5e9" opacity="0.5"/>
                        <text x="345" y="78" font-size="10" fill="#2e7d32" text-anchor="end">Normal</text>
                        
                        <!-- Data line -->
                        <polyline points="50,70 80,65 110,68 140,70 170,72 200,69 230,71 260,68 290,70 320,69 350,71 380,70" 
                                  fill="none" stroke="#4caf50" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
                        
                        <!-- Data points -->
                        <circle cx="50" cy="70" r="3" fill="#4caf50"/>
                        <circle cx="80" cy="65" r="3" fill="#4caf50"/>
                        <circle cx="380" cy="70" r="3" fill="#4caf50"/>
                        
                        <!-- Y-axis labels -->
                        <text x="15" y="185" font-size="10" fill="#666">94%</text>
                        <text x="15" y="105" font-size="10" fill="#666">97%</text>
                        <text x="15" y="35" font-size="10" fill="#666">100%</text>
                    </svg>
                    <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; margin-top: 15px; text-align: center;">
                        <div>
                            <div style="font-size: 11px; color: var(--text-light);">Min</div>
                            <div style="font-size: 14px; font-weight: 700; color: #2196f3;">95%</div>
                        </div>
                        <div>
                            <div style="font-size: 11px; color: var(--text-light);">Avg</div>
                            <div style="font-size: 14px; font-weight: 700; color: #4caf50;">98%</div>
                        </div>
                        <div>
                            <div style="font-size: 11px; color: var(--text-light);">Max</div>
                            <div style="font-size: 14px; font-weight: 700; color: #4caf50;">100%</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Steps Chart -->
            <div class="widget-card">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon green"><i class="fas fa-shoe-prints"></i></div>
                        Daily Steps
                    </div>
                </div>
                <div class="widget-content">
                    <svg viewBox="0 0 400 180" style="width: 100%; height: 150px;">
                        <!-- Bar chart -->
                        <rect x="40" y="130" width="40" height="40" fill="#ff6b9d" opacity="0.6"/>
                        <rect x="90" y="80" width="40" height="90" fill="#ff6b9d" opacity="0.8"/>
                        <rect x="140" y="60" width="40" height="110" fill="#ff6b9d"/>
                        <rect x="190" y="70" width="40" height="100" fill="#ff6b9d"/>
                        <rect x="240" y="90" width="40" height="80" fill="#ff6b9d" opacity="0.8"/>
                        <rect x="290" y="40" width="40" height="130" fill="#ff6b9d" opacity="0.9"/>
                        <rect x="340" y="50" width="40" height="120" fill="#ff6b9d" opacity="0.9"/>
                        
                        <!-- X-axis labels -->
                        <text x="60" y="180" font-size="10" fill="#666">Mon</text>
                        <text x="110" y="180" font-size="10" fill="#666">Tue</text>
                        <text x="160" y="180" font-size="10" fill="#666">Wed</text>
                        <text x="210" y="180" font-size="10" fill="#666">Thu</text>
                        <text x="260" y="180" font-size="10" fill="#666">Fri</text>
                        <text x="310" y="180" font-size="10" fill="#666">Sat</text>
                        <text x="355" y="180" font-size="10" fill="#666">Today</text>
                    </svg>
                    <div style="display: flex; gap: 10px; margin-top: 15px; justify-content: space-around; text-align: center;">
                        <div>
                            <div style="font-size: 11px; color: var(--text-light);">Goal</div>
                            <div style="font-size: 14px; font-weight: 700; color: var(--text-dark);">10,000</div>
                        </div>
                        <div>
                            <div style="font-size: 11px; color: var(--text-light);">Today</div>
                            <div style="font-size: 14px; font-weight: 700; color: var(--primary-pink);">8,432</div>
                        </div>
                        <div>
                            <div style="font-size: 11px; color: var(--text-light);">Weekly Avg</div>
                            <div style="font-size: 14px; font-weight: 700; color: var(--text-dark);">8,956</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Health Summary -->
            <div class="widget-card" style="grid-column: 1 / -1;">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon blue"><i class="fas fa-chart-bar"></i></div>
                        Today's Summary
                    </div>
                </div>
                <div class="widget-content">
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 15px;">
                        <div style="padding: 15px; background: var(--lighter-pink); border-radius: 10px; text-align: center;">
                            <div style="font-size: 11px; color: var(--text-light); margin-bottom: 8px;">Active Minutes</div>
                            <div style="font-size: 20px; font-weight: 700; color: var(--primary-pink);">67 min</div>
                            <div style="font-size: 10px; color: var(--text-light); margin-top: 4px;">Goal: 150 min/week</div>
                        </div>

                        <div style="padding: 15px; background: #e3f2fd; border-radius: 10px; text-align: center;">
                            <div style="font-size: 11px; color: var(--text-light); margin-bottom: 8px;">Resting Heart Rate</div>
                            <div style="font-size: 20px; font-weight: 700; color: #1565c0;">62 bpm</div>
                            <div style="font-size: 10px; color: var(--text-light); margin-top: 4px;">Normal for pregnancy</div>
                        </div>

                        <div style="padding: 15px; background: #e8f5e9; border-radius: 10px; text-align: center;">
                            <div style="font-size: 11px; color: var(--text-light); margin-bottom: 8px;">Sleep Last Night</div>
                            <div style="font-size: 20px; font-weight: 700; color: #2e7d32;">7h 32m</div>
                            <div style="font-size: 10px; color: var(--text-light); margin-top: 4px;">Recommended: 7-9 hours</div>
                        </div>

                        <div style="padding: 15px; background: #fff3e0; border-radius: 10px; text-align: center;">
                            <div style="font-size: 11px; color: var(--text-light); margin-bottom: 8px;">Stress Level</div>
                            <div style="font-size: 20px; font-weight: 700; color: #e65100;">Low 😊</div>
                            <div style="font-size: 10px; color: var(--text-light); margin-top: 4px;">Based on HRV</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ============ EXPORT ============
window.renderNutritionPage = renderNutritionPage;
window.renderMentalWellnessPage = renderMentalWellnessPage;
window.renderBabyGrowthPage = renderBabyGrowthPage;
window.renderVaccinationPage = renderVaccinationPage;
window.renderNeonatalHealthPage = renderNeonatalHealthPage;
window.renderWatchInsightsPage = renderWatchInsightsPage;

// ============ SUPPORT GROUPS PAGE ============
function renderSupportGroupsPage(container) {
    container.innerHTML = `
        <div class="page-header">
            <h1 class="page-title">Support Groups & Communities</h1>
            <p class="page-subtitle">Connect with other mothers and get support from communities</p>
        </div>

        <div class="dashboard-grid">
            <!-- Join Communication Apps -->
            <div class="widget-card" style="grid-column: 1 / -1;">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon pink"><i class="fas fa-comments"></i></div>
                        Join Community Chat Groups
                    </div>
                </div>
                <div class="widget-content">
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); gap: 15px;">
                        <!-- WhatsApp Group -->
                        <div style="padding: 20px; background: #e8f5e9; border-radius: 12px; text-align: center; cursor: pointer; transition: transform 0.3s ease; border: 2px solid transparent;" onmouseover="this.style.transform='scale(1.05)'; this.style.borderColor='#4caf50'" onmouseout="this.style.transform='scale(1)'; this.style.borderColor='transparent'">
                            <div style="font-size: 32px; margin-bottom: 10px;">💬</div>
                            <div style="font-size: 14px; font-weight: 700; color: #2e7d32; margin-bottom: 8px;">WhatsApp</div>
                            <div style="font-size: 11px; color: #558b2f; margin-bottom: 12px;">Join our active WhatsApp group</div>
                            <button style="background: #4caf50; color: white; border: none; padding: 10px 16px; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 12px; width: 100%;">Join Group</button>
                        </div>

                        <!-- Telegram Group -->
                        <div style="padding: 20px; background: #e3f2fd; border-radius: 12px; text-align: center; cursor: pointer; transition: transform 0.3s ease; border: 2px solid transparent;" onmouseover="this.style.transform='scale(1.05)'; this.style.borderColor='#2196f3'" onmouseout="this.style.transform='scale(1)'; this.style.borderColor='transparent'">
                            <div style="font-size: 32px; margin-bottom: 10px;">📱</div>
                            <div style="font-size: 14px; font-weight: 700; color: #1565c0; margin-bottom: 8px;">Telegram</div>
                            <div style="font-size: 11px; color: #0d47a1; margin-bottom: 12px;">Fast & secure messaging</div>
                            <button style="background: #2196f3; color: white; border: none; padding: 10px 16px; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 12px; width: 100%;">Join Group</button>
                        </div>

                        <!-- Instagram Community -->
                        <div style="padding: 20px; background: #fce4ec; border-radius: 12px; text-align: center; cursor: pointer; transition: transform 0.3s ease; border: 2px solid transparent;" onmouseover="this.style.transform='scale(1.05)'; this.style.borderColor='#c2185b'" onmouseout="this.style.transform='scale(1)'; this.style.borderColor='transparent'">
                            <div style="font-size: 32px; margin-bottom: 10px;">📸</div>
                            <div style="font-size: 14px; font-weight: 700; color: #c2185b; margin-bottom: 8px;">Instagram</div>
                            <div style="font-size: 11px; color: #880e4f; margin-bottom: 12px;">Follow & share experiences</div>
                            <button style="background: #c2185b; color: white; border: none; padding: 10px 16px; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 12px; width: 100%;">Follow</button>
                        </div>

                        <!-- Facebook Group -->
                        <div style="padding: 20px; background: #f3e5f5; border-radius: 12px; text-align: center; cursor: pointer; transition: transform 0.3s ease; border: 2px solid transparent;" onmouseover="this.style.transform='scale(1.05)'; this.style.borderColor='#7b1fa2'" onmouseout="this.style.transform='scale(1)'; this.style.borderColor='transparent'">
                            <div style="font-size: 32px; margin-bottom: 10px;">f</div>
                            <div style="font-size: 14px; font-weight: 700; color: #7b1fa2; margin-bottom: 8px;">Facebook</div>
                            <div style="font-size: 11px; color: #4a148c; margin-bottom: 12px;">Connect with thousands</div>
                            <button style="background: #7b1fa2; color: white; border: none; padding: 10px 16px; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 12px; width: 100%;">Join Group</button>
                        </div>

                        <!-- Discord Community -->
                        <div style="padding: 20px; background: #ede7f6; border-radius: 12px; text-align: center; cursor: pointer; transition: transform 0.3s ease; border: 2px solid transparent;" onmouseover="this.style.transform='scale(1.05)'; this.style.borderColor='#512da8'" onmouseout="this.style.transform='scale(1)'; this.style.borderColor='transparent'">
                            <div style="font-size: 32px; margin-bottom: 10px;">🎮</div>
                            <div style="font-size: 14px; font-weight: 700; color: #512da8; margin-bottom: 8px;">Discord</div>
                            <div style="font-size: 11px; color: #311b92; margin-bottom: 12px;">Voice & text channels</div>
                            <button style="background: #512da8; color: white; border: none; padding: 10px 16px; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 12px; width: 100%;">Join Server</button>
                        </div>

                        <!-- LinkedIn Network -->
                        <div style="padding: 20px; background: #e1f5fe; border-radius: 12px; text-align: center; cursor: pointer; transition: transform 0.3s ease; border: 2px solid transparent;" onmouseover="this.style.transform='scale(1.05)'; this.style.borderColor='#01579b'" onmouseout="this.style.transform='scale(1)'; this.style.borderColor='transparent'">
                            <div style="font-size: 32px; margin-bottom: 10px;">💼</div>
                            <div style="font-size: 14px; font-weight: 700; color: #01579b; margin-bottom: 8px;">LinkedIn</div>
                            <div style="font-size: 11px; color: #006064; margin-bottom: 12px;">Professional networking</div>
                            <button style="background: #01579b; color: white; border: none; padding: 10px 16px; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 12px; width: 100%;">Connect</button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Organizations & Support Groups -->
            <div class="widget-card" style="grid-column: 1 / -1;">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon blue"><i class="fas fa-hands-helping"></i></div>
                        Mom Communities & Organizations
                    </div>
                </div>
                <div class="widget-content">
                    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px;">
                        <!-- Rotary Club -->
                        <div style="padding: 15px; background: var(--lighter-pink); border-radius: 10px; border-left: 4px solid var(--primary-pink);">
                            <div style="font-size: 13px; font-weight: 700; color: var(--primary-pink); margin-bottom: 8px;">🤝 Rotary Club Mom Activities</div>
                            <div style="font-size: 11px; color: var(--text-light); margin-bottom: 10px; line-height: 1.5;">
                                Community service programs for expectant mothers. Monthly meetups, workshops, and wellness activities.
                            </div>
                            <div style="display: flex; gap: 10px;">
                                <button style="flex: 1; background: var(--primary-pink); color: white; border: none; padding: 8px 12px; border-radius: 6px; cursor: pointer; font-size: 11px; font-weight: 600;">Learn More</button>
                                <button style="flex: 1; background: white; color: var(--primary-pink); border: 2px solid var(--primary-pink); padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: 11px; font-weight: 600;">Join</button>
                            </div>
                        </div>

                        <!-- Mom Caring Societies -->
                        <div style="padding: 15px; background: #e3f2fd; border-radius: 10px; border-left: 4px solid #2196f3;">
                            <div style="font-size: 13px; font-weight: 700; color: #1565c0; margin-bottom: 8px;">👩‍👧 Mom Caring Societies</div>
                            <div style="font-size: 11px; color: var(--text-light); margin-bottom: 10px; line-height: 1.5;">
                                Support networks focused on mental health, nutrition, and postpartum care. Peer mentoring available.
                            </div>
                            <div style="display: flex; gap: 10px;">
                                <button style="flex: 1; background: #2196f3; color: white; border: none; padding: 8px 12px; border-radius: 6px; cursor: pointer; font-size: 11px; font-weight: 600;">Learn More</button>
                                <button style="flex: 1; background: white; color: #2196f3; border: 2px solid #2196f3; padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: 11px; font-weight: 600;">Join</button>
                            </div>
                        </div>

                        <!-- Health Aid Foundation -->
                        <div style="padding: 15px; background: #e8f5e9; border-radius: 10px; border-left: 4px solid #4caf50;">
                            <div style="font-size: 13px; font-weight: 700; color: #2e7d32; margin-bottom: 8px;">🏥 Health Aid Foundation</div>
                            <div style="font-size: 11px; color: var(--text-light); margin-bottom: 10px; line-height: 1.5;">
                                Free medical consultations, emergency support, and health awareness camps for pregnant women.
                            </div>
                            <div style="display: flex; gap: 10px;">
                                <button style="flex: 1; background: #4caf50; color: white; border: none; padding: 8px 12px; border-radius: 6px; cursor: pointer; font-size: 11px; font-weight: 600;">Learn More</button>
                                <button style="flex: 1; background: white; color: #4caf50; border: 2px solid #4caf50; padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: 11px; font-weight: 600;">Join</button>
                            </div>
                        </div>

                        <!-- Women's Empowerment -->
                        <div style="padding: 15px; background: #fff3e0; border-radius: 10px; border-left: 4px solid #ff9800;">
                            <div style="font-size: 13px; font-weight: 700; color: #e65100; margin-bottom: 8px;">👩‍💼 Women's Empowerment Group</div>
                            <div style="font-size: 11px; color: var(--text-light); margin-bottom: 10px; line-height: 1.5;">
                                Career guidance, work-life balance, and financial planning for working mothers. Skills training programs.
                            </div>
                            <div style="display: flex; gap: 10px;">
                                <button style="flex: 1; background: #ff9800; color: white; border: none; padding: 8px 12px; border-radius: 6px; cursor: pointer; font-size: 11px; font-weight: 600;">Learn More</button>
                                <button style="flex: 1; background: white; color: #ff9800; border: 2px solid #ff9800; padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: 11px; font-weight: 600;">Join</button>
                            </div>
                        </div>

                        <!-- Child Safety Network -->
                        <div style="padding: 15px; background: #fce4ec; border-radius: 10px; border-left: 4px solid #c2185b;">
                            <div style="font-size: 13px; font-weight: 700; color: #c2185b; margin-bottom: 8px;">🛡️ Child Safety Network</div>
                            <div style="font-size: 11px; color: var(--text-light); margin-bottom: 10px; line-height: 1.5;">
                                Resources for child safety, development milestones, emergency preparedness, and parenting tips.
                            </div>
                            <div style="display: flex; gap: 10px;">
                                <button style="flex: 1; background: #c2185b; color: white; border: none; padding: 8px 12px; border-radius: 6px; cursor: pointer; font-size: 11px; font-weight: 600;">Learn More</button>
                                <button style="flex: 1; background: white; color: #c2185b; border: 2px solid #c2185b; padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: 11px; font-weight: 600;">Join</button>
                            </div>
                        </div>

                        <!-- Lactation Support -->
                        <div style="padding: 15px; background: #f3e5f5; border-radius: 10px; border-left: 4px solid #7b1fa2;">
                            <div style="font-size: 13px; font-weight: 700; color: #7b1fa2; margin-bottom: 8px;">🤱 Lactation Support Group</div>
                            <div style="font-size: 11px; color: var(--text-light); margin-bottom: 10px; line-height: 1.5;">
                                Expert lactation consultants, feeding support, and peer mentoring for breastfeeding mothers.
                            </div>
                            <div style="display: flex; gap: 10px;">
                                <button style="flex: 1; background: #7b1fa2; color: white; border: none; padding: 8px 12px; border-radius: 6px; cursor: pointer; font-size: 11px; font-weight: 600;">Learn More</button>
                                <button style="flex: 1; background: white; color: #7b1fa2; border: 2px solid #7b1fa2; padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: 11px; font-weight: 600;">Join</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- My Groups & Activity -->
            <div class="widget-card" style="grid-column: 1 / -1;">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon green"><i class="fas fa-users"></i></div>
                        My Groups & Activity
                    </div>
                </div>
                <div class="widget-content">
                    <div style="display: grid; gap: 12px;">
                        <!-- Joined Group 1 -->
                        <div style="padding: 12px; background: var(--lighter-pink); border-radius: 8px; display: flex; justify-content: space-between; align-items: center;">
                            <div>
                                <div style="font-weight: 600; color: var(--text-dark); margin-bottom: 4px;">UMBILICA Mom Support</div>
                                <div style="font-size: 11px; color: var(--text-light);">💬 WhatsApp Group • 2,345 members • Active today</div>
                            </div>
                            <button style="background: var(--primary-pink); color: white; border: none; padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: 11px; font-weight: 600;">Open</button>
                        </div>

                        <!-- Joined Group 2 -->
                        <div style="padding: 12px; background: #e3f2fd; border-radius: 8px; display: flex; justify-content: space-between; align-items: center;">
                            <div>
                                <div style="font-weight: 600; color: var(--text-dark); margin-bottom: 4px;">Rotary Club Mothers Program</div>
                                <div style="font-size: 11px; color: var(--text-light);">🤝 Community • 342 members • Next meetup: Dec 25</div>
                            </div>
                            <button style="background: #2196f3; color: white; border: none; padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: 11px; font-weight: 600;">Details</button>
                        </div>

                        <!-- Joined Group 3 -->
                        <div style="padding: 12px; background: #e8f5e9; border-radius: 8px; display: flex; justify-content: space-between; align-items: center;">
                            <div>
                                <div style="font-weight: 600; color: var(--text-dark); margin-bottom: 4px;">Health Aid Foundation Wellness</div>
                                <div style="font-size: 11px; color: var(--text-light);">🏥 Health • 1,872 members • Expert consultations available</div>
                            </div>
                            <button style="background: #4caf50; color: white; border: none; padding: 6px 12px; border-radius: 6px; cursor: pointer; font-size: 11px; font-weight: 600;">Join Events</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// ============ APPOINTMENTS PAGE (ENHANCED) ============
function renderAppointmentsPage(container) {
    container.innerHTML = `
        <div class="page-header">
            <h1 class="page-title">Appointments & To-Do List</h1>
            <p class="page-subtitle">Manage your healthcare appointments and daily tasks</p>
        </div>

        <div class="dashboard-grid">
            <!-- Add New Appointment/Task -->
            <div class="widget-card" style="grid-column: 1 / -1;">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon pink"><i class="fas fa-plus-circle"></i></div>
                        Add New Appointment or Task
                    </div>
                </div>
                <div class="widget-content">
                    <div style="display: grid; gap: 12px;">
                        <div>
                            <label style="display: block; font-size: 12px; font-weight: 600; color: var(--text-dark); margin-bottom: 6px;">Title</label>
                            <input type="text" id="appointmentTitle" placeholder="e.g., Doctor's appointment, Prenatal check-up" style="width: 100%; padding: 10px; border: 1px solid var(--border-color); border-radius: 6px; font-size: 13px; box-sizing: border-box;">
                        </div>
                        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px;">
                            <div>
                                <label style="display: block; font-size: 12px; font-weight: 600; color: var(--text-dark); margin-bottom: 6px;">Date</label>
                                <input type="date" id="appointmentDate" style="width: 100%; padding: 10px; border: 1px solid var(--border-color); border-radius: 6px; font-size: 13px; box-sizing: border-box;">
                            </div>
                            <div>
                                <label style="display: block; font-size: 12px; font-weight: 600; color: var(--text-dark); margin-bottom: 6px;">Time</label>
                                <input type="time" id="appointmentTime" style="width: 100%; padding: 10px; border: 1px solid var(--border-color); border-radius: 6px; font-size: 13px; box-sizing: border-box;">
                            </div>
                        </div>
                        <div>
                            <label style="display: block; font-size: 12px; font-weight: 600; color: var(--text-dark); margin-bottom: 6px;">Type</label>
                            <select id="appointmentType" style="width: 100%; padding: 10px; border: 1px solid var(--border-color); border-radius: 6px; font-size: 13px; box-sizing: border-box; background: white;">
                                <option value="appointment">Healthcare Appointment</option>
                                <option value="task">Task/Reminder</option>
                                <option value="event">Community Event</option>
                            </select>
                        </div>
                        <div>
                            <label style="display: block; font-size: 12px; font-weight: 600; color: var(--text-dark); margin-bottom: 6px;">Notes</label>
                            <textarea id="appointmentNotes" placeholder="Add any additional notes..." style="width: 100%; padding: 10px; border: 1px solid var(--border-color); border-radius: 6px; font-size: 13px; box-sizing: border-box; resize: vertical; min-height: 80px;"></textarea>
                        </div>
                        <button onclick="addAppointment()" style="background: var(--primary-pink); color: white; border: none; padding: 12px; border-radius: 6px; cursor: pointer; font-weight: 600; font-size: 13px;">+ Add Appointment/Task</button>
                    </div>
                </div>
            </div>

            <!-- Upcoming Appointments -->
            <div class="widget-card" style="grid-column: 1 / -1;">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon pink"><i class="fas fa-calendar-check"></i></div>
                        Upcoming Appointments
                    </div>
                </div>
                <div class="widget-content">
                    <div style="display: grid; gap: 12px;">
                        <!-- Appointment 1 -->
                        <div style="padding: 12px; background: var(--lighter-pink); border-radius: 8px; border-left: 4px solid var(--primary-pink); display: flex; justify-content: space-between; align-items: start;">
                            <div style="flex: 1;">
                                <div style="font-weight: 600; color: var(--text-dark); margin-bottom: 4px;">👨‍⚕️ Prenatal Check-up with Dr. Sarah Mitchell</div>
                                <div style="font-size: 11px; color: var(--text-light); margin-bottom: 8px; display: flex; gap: 15px;">
                                    <span>📅 Dec 22, 2024 • 2:30 PM</span>
                                    <span>📍 Central Hospital, Room 302</span>
                                </div>
                                <div style="font-size: 11px; color: var(--text-dark); background: white; padding: 8px; border-radius: 4px;">
                                    <strong>Topics:</strong> Baby development check, Vitals review, Blood test results
                                </div>
                            </div>
                            <div style="display: flex; gap: 8px; flex-direction: column; margin-left: 10px;">
                                <button style="background: var(--primary-pink); color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 11px; font-weight: 600; white-space: nowrap;">Reschedule</button>
                                <button style="background: white; color: var(--primary-pink); border: 2px solid var(--primary-pink); padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 11px; font-weight: 600; white-space: nowrap;">Cancel</button>
                            </div>
                        </div>

                        <!-- Appointment 2 -->
                        <div style="padding: 12px; background: #e3f2fd; border-radius: 8px; border-left: 4px solid #2196f3; display: flex; justify-content: space-between; align-items: start;">
                            <div style="flex: 1;">
                                <div style="font-weight: 600; color: var(--text-dark); margin-bottom: 4px;">💚 Nutrition Consultation</div>
                                <div style="font-size: 11px; color: var(--text-light); margin-bottom: 8px; display: flex; gap: 15px;">
                                    <span>📅 Dec 28, 2024 • 11:00 AM</span>
                                    <span>📍 Wellness Center - Virtual</span>
                                </div>
                                <div style="font-size: 11px; color: var(--text-dark); background: white; padding: 8px; border-radius: 4px;">
                                    <strong>Topics:</strong> Diet plan review, Nutrient intake, Meal planning
                                </div>
                            </div>
                            <div style="display: flex; gap: 8px; flex-direction: column; margin-left: 10px;">
                                <button style="background: #2196f3; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 11px; font-weight: 600; white-space: nowrap;">Join Video</button>
                                <button style="background: white; color: #2196f3; border: 2px solid #2196f3; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 11px; font-weight: 600; white-space: nowrap;">Reschedule</button>
                            </div>
                        </div>

                        <!-- Appointment 3 -->
                        <div style="padding: 12px; background: #e8f5e9; border-radius: 8px; border-left: 4px solid #4caf50; display: flex; justify-content: space-between; align-items: start;">
                            <div style="flex: 1;">
                                <div style="font-weight: 600; color: var(--text-dark); margin-bottom: 4px;">🧘 Mental Wellness Check-in</div>
                                <div style="font-size: 11px; color: var(--text-light); margin-bottom: 8px; display: flex; gap: 15px;">
                                    <span>📅 Jan 5, 2025 • 3:00 PM</span>
                                    <span>📍 Dr. Jennifer - Virtual Call</span>
                                </div>
                                <div style="font-size: 11px; color: var(--text-dark); background: white; padding: 8px; border-radius: 4px;">
                                    <strong>Topics:</strong> Stress management, Sleep patterns, Mood assessment
                                </div>
                            </div>
                            <div style="display: flex; gap: 8px; flex-direction: column; margin-left: 10px;">
                                <button style="background: #4caf50; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 11px; font-weight: 600; white-space: nowrap;">Join Call</button>
                                <button style="background: white; color: #4caf50; border: 2px solid #4caf50; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 11px; font-weight: 600; white-space: nowrap;">Reschedule</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- To-Do List & Tasks -->
            <div class="widget-card" style="grid-column: 1 / -1;">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon blue"><i class="fas fa-tasks"></i></div>
                        Today's To-Do List
                    </div>
                </div>
                <div class="widget-content">
                    <div style="display: grid; gap: 10px;">
                        <!-- Task 1 -->
                        <div style="padding: 12px; background: var(--lighter-pink); border-radius: 8px; display: flex; gap: 12px; align-items: center;">
                            <input type="checkbox" checked style="width: 18px; height: 18px; cursor: pointer; accent-color: var(--primary-pink);">
                            <div style="flex: 1;">
                                <div style="font-weight: 600; color: var(--text-dark); text-decoration: line-through; opacity: 0.7;">Take prenatal vitamins</div>
                                <div style="font-size: 11px; color: var(--text-light);">Completed at 8:30 AM</div>
                            </div>
                            <span style="background: #4caf50; color: white; padding: 4px 8px; border-radius: 4px; font-size: 10px; font-weight: 600;">✓ Done</span>
                        </div>

                        <!-- Task 2 -->
                        <div style="padding: 12px; background: #e3f2fd; border-radius: 8px; display: flex; gap: 12px; align-items: center;">
                            <input type="checkbox" style="width: 18px; height: 18px; cursor: pointer; accent-color: #2196f3;">
                            <div style="flex: 1;">
                                <div style="font-weight: 600; color: var(--text-dark);">Drink 8 glasses of water</div>
                                <div style="font-size: 11px; color: var(--text-light);">Progress: 5/8 glasses consumed</div>
                                <div style="width: 100%; height: 4px; background: #e0e0e0; border-radius: 2px; margin-top: 6px;">
                                    <div style="width: 62.5%; height: 100%; background: #2196f3; border-radius: 2px;"></div>
                                </div>
                            </div>
                            <span style="background: #2196f3; color: white; padding: 4px 8px; border-radius: 4px; font-size: 10px; font-weight: 600;">In Progress</span>
                        </div>

                        <!-- Task 3 -->
                        <div style="padding: 12px; background: #e8f5e9; border-radius: 8px; display: flex; gap: 12px; align-items: center;">
                            <input type="checkbox" style="width: 18px; height: 18px; cursor: pointer; accent-color: #4caf50;">
                            <div style="flex: 1;">
                                <div style="font-weight: 600; color: var(--text-dark);">30-minute light walk or stretching</div>
                                <div style="font-size: 11px; color: var(--text-light);">Due today before 5:00 PM</div>
                            </div>
                            <span style="background: #ff9800; color: white; padding: 4px 8px; border-radius: 4px; font-size: 10px; font-weight: 600;">Pending</span>
                        </div>

                        <!-- Task 4 -->
                        <div style="padding: 12px; background: #fff3e0; border-radius: 8px; display: flex; gap: 12px; align-items: center;">
                            <input type="checkbox" style="width: 18px; height: 18px; cursor: pointer; accent-color: #ff9800;">
                            <div style="flex: 1;">
                                <div style="font-weight: 600; color: var(--text-dark);">Review meal plan for tomorrow</div>
                                <div style="font-size: 11px; color: var(--text-light);">Due by 9:00 PM tonight</div>
                            </div>
                            <span style="background: #ff9800; color: white; padding: 4px 8px; border-radius: 4px; font-size: 10px; font-weight: 600;">Pending</span>
                        </div>

                        <!-- Task 5 -->
                        <div style="padding: 12px; background: #fce4ec; border-radius: 8px; display: flex; gap: 12px; align-items: center;">
                            <input type="checkbox" style="width: 18px; height: 18px; cursor: pointer; accent-color: #c2185b;">
                            <div style="flex: 1;">
                                <div style="font-weight: 600; color: var(--text-dark);">Log blood pressure reading</div>
                                <div style="font-size: 11px; color: var(--text-light);">Last recorded: 3 days ago</div>
                            </div>
                            <span style="background: #f44336; color: white; padding: 4px 8px; border-radius: 4px; font-size: 10px; font-weight: 600;">Overdue</span>
                        </div>

                        <!-- Task 6 -->
                        <div style="padding: 12px; background: #f3e5f5; border-radius: 8px; display: flex; gap: 12px; align-items: center;">
                            <input type="checkbox" style="width: 18px; height: 18px; cursor: pointer; accent-color: #7b1fa2;">
                            <div style="flex: 1;">
                                <div style="font-weight: 600; color: var(--text-dark);">Attend Rotary Club monthly meetup</div>
                                <div style="font-size: 11px; color: var(--text-light);">Upcoming: Dec 25, 10:00 AM</div>
                            </div>
                            <span style="background: #7b1fa2; color: white; padding: 4px 8px; border-radius: 4px; font-size: 10px; font-weight: 600;">Upcoming</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Statistics -->
            <div class="widget-card">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon pink"><i class="fas fa-chart-bar"></i></div>
                        Task Statistics
                    </div>
                </div>
                <div class="widget-content">
                    <div style="text-align: center;">
                        <div style="font-size: 32px; font-weight: 700; color: var(--primary-pink); margin-bottom: 10px;">6</div>
                        <div style="color: var(--text-light); margin-bottom: 15px;">Total Tasks This Week</div>
                        <div style="display: grid; gap: 10px;">
                            <div style="padding: 10px; background: var(--lighter-pink); border-radius: 6px;">
                                <div style="font-size: 11px; color: var(--text-light); margin-bottom: 4px;">Completed</div>
                                <div style="font-size: 20px; font-weight: 700; color: #4caf50;">2</div>
                            </div>
                            <div style="padding: 10px; background: #e3f2fd; border-radius: 6px;">
                                <div style="font-size: 11px; color: var(--text-light); margin-bottom: 4px;">In Progress</div>
                                <div style="font-size: 20px; font-weight: 700; color: #2196f3;">1</div>
                            </div>
                            <div style="padding: 10px; background: #fff3e0; border-radius: 6px;">
                                <div style="font-size: 11px; color: var(--text-light); margin-bottom: 4px;">Pending</div>
                                <div style="font-size: 20px; font-weight: 700; color: #ff9800;">3</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Appointment History -->
            <div class="widget-card">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon green"><i class="fas fa-history"></i></div>
                        Recent Completed
                    </div>
                </div>
                <div class="widget-content">
                    <div style="display: grid; gap: 10px;">
                        <div style="padding: 10px; background: #e8f5e9; border-radius: 6px; border-left: 3px solid #4caf50;">
                            <div style="font-size: 12px; font-weight: 600; color: var(--text-dark); margin-bottom: 2px;">✓ Blood Test</div>
                            <div style="font-size: 10px; color: var(--text-light);">Dec 15, 2024</div>
                        </div>
                        <div style="padding: 10px; background: #e8f5e9; border-radius: 6px; border-left: 3px solid #4caf50;">
                            <div style="font-size: 12px; font-weight: 600; color: var(--text-dark); margin-bottom: 2px;">✓ Ultrasound Scan</div>
                            <div style="font-size: 10px; color: var(--text-light);">Dec 10, 2024</div>
                        </div>
                        <div style="padding: 10px; background: #e8f5e9; border-radius: 6px; border-left: 3px solid #4caf50;">
                            <div style="font-size: 12px; font-weight: 600; color: var(--text-dark); margin-bottom: 2px;">✓ Nutrition Check</div>
                            <div style="font-size: 10px; color: var(--text-light);">Dec 5, 2024</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

window.renderSupportGroupsPage = renderSupportGroupsPage;
window.renderAppointmentsPage = renderAppointmentsPage;

// Helper function to add appointments (will update when backend is ready)
function addAppointment() {
    const title = document.getElementById('appointmentTitle')?.value;
    const date = document.getElementById('appointmentDate')?.value;
    const time = document.getElementById('appointmentTime')?.value;
    const type = document.getElementById('appointmentType')?.value;
    const notes = document.getElementById('appointmentNotes')?.value;
    
    if(title && date && time) {
        alert('✅ Appointment added:\\n' + title + '\\nDate: ' + date + ' at ' + time);
        // Clear form
        document.getElementById('appointmentTitle').value = '';
        document.getElementById('appointmentDate').value = '';
        document.getElementById('appointmentTime').value = '';
        document.getElementById('appointmentNotes').value = '';
    } else {
        alert('⚠️ Please fill in all required fields (Title, Date, Time)');
    }
}

// ============ SOS & EMERGENCY DISPATCH SYSTEM PAGE ============
function renderSOSPage(container) {
    container.innerHTML = `
        <div class="page-header">
            <h1 class="page-title">🚨 SOS & Emergency Dispatch</h1>
            <p class="page-subtitle">Quick emergency response and real-time medical assistance</p>
        </div>

        <div class="dashboard-grid">
            <!-- Emergency Alert Panel -->
            <div class="widget-card" style="grid-column: 1 / -1; background: linear-gradient(135deg, #f44336 0%, #d32f2f 100%); border: 3px solid #b71c1c;">
                <div class="widget-header" style="border-bottom: 2px solid rgba(255,255,255,0.3);">
                    <div class="widget-title" style="color: white;">
                        <div style="font-size: 32px;">🚨</div>
                        Emergency Alert System
                    </div>
                </div>
                <div class="widget-content" style="color: white;">
                    <div style="display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 15px; margin-bottom: 20px;">
                        <div style="text-align: center; padding: 15px; background: rgba(255,255,255,0.1); border-radius: 10px;">
                            <div style="font-size: 28px; margin-bottom: 8px;">📍</div>
                            <div style="font-size: 12px; color: rgba(255,255,255,0.8);">Current Location</div>
                            <div style="font-size: 14px; font-weight: 700; margin-top: 5px;">Central Hospital Zone</div>
                        </div>
                        <div style="text-align: center; padding: 15px; background: rgba(255,255,255,0.1); border-radius: 10px;">
                            <div style="font-size: 28px; margin-bottom: 8px;">⏱️</div>
                            <div style="font-size: 12px; color: rgba(255,255,255,0.8);">Response Time</div>
                            <div style="font-size: 14px; font-weight: 700; margin-top: 5px;">3-5 Minutes</div>
                        </div>
                        <div style="text-align: center; padding: 15px; background: rgba(255,255,255,0.1); border-radius: 10px;">
                            <div style="font-size: 28px; margin-bottom: 8px;">📱</div>
                            <div style="font-size: 12px; color: rgba(255,255,255,0.8);">Emergency Line</div>
                            <div style="font-size: 14px; font-weight: 700; margin-top: 5px;">108 / 102</div>
                        </div>
                    </div>
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-bottom: 20px;">
                        <button onclick="triggerSOS()" style="background: white; color: #d32f2f; border: none; padding: 16px; border-radius: 10px; font-weight: 700; font-size: 16px; cursor: pointer; transition: all 0.3s ease; display: flex; align-items: center; justify-content: center; gap: 10px;">
                            <i class="fas fa-exclamation-circle"></i> TRIGGER SOS ALERT
                        </button>
                        <button style="background: rgba(255,255,255,0.2); color: white; border: 2px solid white; padding: 14px; border-radius: 10px; font-weight: 700; font-size: 16px; cursor: pointer; transition: all 0.3s ease; display: flex; align-items: center; justify-content: center; gap: 10px;">
                            <i class="fas fa-phone"></i> CALL AMBULANCE
                        </button>
                    </div>
                    <div style="background: rgba(0,0,0,0.2); padding: 12px; border-radius: 8px; font-size: 12px; line-height: 1.6;">
                        <strong>⚠️ Emergency Status:</strong> System active & monitored 24/7. Triggering SOS will immediately alert nearest hospitals, ambulances, and registered emergency contacts.
                    </div>
                </div>
            </div>

            <!-- Real-time Map & Location Tracking -->
            <div class="widget-card" style="grid-column: 1 / -1;">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon" style="background: #2196f3; color: white;"><i class="fas fa-map"></i></div>
                        Real-Time Location Map & Ambulance Tracking
                    </div>
                </div>
                <div class="widget-content">
                    <!-- Map Container -->
                    <div style="position: relative; width: 100%; height: 350px; background: linear-gradient(135deg, #e3f2fd 0%, #bbdefb 100%); border-radius: 12px; overflow: hidden; margin-bottom: 15px; display: flex; align-items: center; justify-content: center; border: 2px solid #90caf9;">
                        <!-- Map SVG (Simplified representation) -->
                        <svg viewBox="0 0 400 300" style="width: 100%; height: 100%; position: absolute; top: 0; left: 0;">
                            <!-- Map Grid -->
                            <rect width="400" height="300" fill="#e3f2fd" opacity="0.5"/>
                            <line x1="50" y1="0" x2="50" y2="300" stroke="#90caf9" stroke-width="1" stroke-dasharray="5,5"/>
                            <line x1="100" y1="0" x2="100" y2="300" stroke="#90caf9" stroke-width="1" stroke-dasharray="5,5"/>
                            <line x1="150" y1="0" x2="150" y2="300" stroke="#90caf9" stroke-width="1" stroke-dasharray="5,5"/>
                            <line x1="200" y1="0" x2="200" y2="300" stroke="#90caf9" stroke-width="1" stroke-dasharray="5,5"/>
                            <line x1="250" y1="0" x2="250" y2="300" stroke="#90caf9" stroke-width="1" stroke-dasharray="5,5"/>
                            <line x1="300" y1="0" x2="300" y2="300" stroke="#90caf9" stroke-width="1" stroke-dasharray="5,5"/>
                            <line x1="350" y1="0" x2="350" y2="300" stroke="#90caf9" stroke-width="1" stroke-dasharray="5,5"/>
                            
                            <line x1="0" y1="50" x2="400" y2="50" stroke="#90caf9" stroke-width="1" stroke-dasharray="5,5"/>
                            <line x1="0" y1="100" x2="400" y2="100" stroke="#90caf9" stroke-width="1" stroke-dasharray="5,5"/>
                            <line x1="0" y1="150" x2="400" y2="150" stroke="#90caf9" stroke-width="1" stroke-dasharray="5,5"/>
                            <line x1="0" y1="200" x2="400" y2="200" stroke="#90caf9" stroke-width="1" stroke-dasharray="5,5"/>
                            <line x1="0" y1="250" x2="400" y2="250" stroke="#90caf9" stroke-width="1" stroke-dasharray="5,5"/>
                            
                            <!-- Hospital Markers -->
                            <circle cx="80" cy="80" r="8" fill="#4caf50" opacity="0.7"/>
                            <circle cx="80" cy="80" r="12" fill="none" stroke="#4caf50" stroke-width="2" opacity="0.5"/>
                            <text x="85" y="95" font-size="10" fill="#2e7d32">Hospital</text>
                            
                            <circle cx="320" cy="240" r="8" fill="#4caf50" opacity="0.7"/>
                            <circle cx="320" cy="240" r="12" fill="none" stroke="#4caf50" stroke-width="2" opacity="0.5"/>
                            <text x="325" y="255" font-size="10" fill="#2e7d32">Hospital</text>
                            
                            <!-- Ambulances in Motion -->
                            <g>
                                <!-- Ambulance 1 (closest) -->
                                <rect x="140" y="110" width="20" height="12" fill="#ff6b9d" rx="2"/>
                                <circle cx="142" cy="122" r="2" fill="#333"/>
                                <circle cx="156" cy="122" r="2" fill="#333"/>
                                <text x="150" y="105" font-size="8" fill="#ff6b9d" text-anchor="middle" font-weight="bold">🚑</text>
                                <circle cx="150" cy="116" r="15" fill="none" stroke="#ff6b9d" stroke-width="1" stroke-dasharray="2,2" opacity="0.5"/>
                                <text x="150" y="135" font-size="9" fill="#ff6b9d" text-anchor="middle" font-weight="600">2.3 km</text>
                            </g>
                            
                            <!-- Ambulance 2 -->
                            <g>
                                <rect x="260" y="150" width="20" height="12" fill="#ff9800" rx="2"/>
                                <circle cx="262" cy="162" r="2" fill="#333"/>
                                <circle cx="276" cy="162" r="2" fill="#333"/>
                                <text x="270" y="145" font-size="8" fill="#ff9800" text-anchor="middle" font-weight="bold">🚑</text>
                                <text x="270" y="175" font-size="9" fill="#ff9800" text-anchor="middle" font-weight="600">4.1 km</text>
                            </g>
                            
                            <!-- Patient Location (User) -->
                            <circle cx="200" cy="150" r="10" fill="#2196f3"/>
                            <circle cx="200" cy="150" r="20" fill="none" stroke="#2196f3" stroke-width="2" opacity="0.3" stroke-dasharray="3,3"/>
                            <circle cx="200" cy="150" r="30" fill="none" stroke="#2196f3" stroke-width="1" opacity="0.2" stroke-dasharray="3,3"/>
                            <text x="200" y="175" font-size="10" fill="#1565c0" text-anchor="middle" font-weight="600">📍 You</text>
                            
                            <!-- Compass Rose -->
                            <g opacity="0.6">
                                <line x1="370" y1="20" x2="370" y2="40" stroke="#666" stroke-width="2"/>
                                <text x="370" y="15" font-size="10" fill="#666" text-anchor="middle" font-weight="600">N</text>
                            </g>
                        </svg>
                    </div>
                    
                    <!-- Map Legend -->
                    <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px;">
                        <div style="padding: 10px; background: #e8f5e9; border-radius: 8px; text-align: center;">
                            <div style="font-size: 16px; margin-bottom: 4px;">🏥</div>
                            <div style="font-size: 11px; color: var(--text-light);">Hospitals</div>
                        </div>
                        <div style="padding: 10px; background: #fff3e0; border-radius: 8px; text-align: center;">
                            <div style="font-size: 16px; margin-bottom: 4px;">🚑</div>
                            <div style="font-size: 11px; color: var(--text-light);">Ambulances</div>
                        </div>
                        <div style="padding: 10px; background: #e3f2fd; border-radius: 8px; text-align: center;">
                            <div style="font-size: 16px; margin-bottom: 4px;">📍</div>
                            <div style="font-size: 11px; color: var(--text-light);">Your Location</div>
                        </div>
                        <div style="padding: 10px; background: #f3e5f5; border-radius: 8px; text-align: center;">
                            <div style="font-size: 16px; margin-bottom: 4px;">🎯</div>
                            <div style="font-size: 11px; color: var(--text-light);">GPS Signal</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Ambulances in Service -->
            <div class="widget-card" style="grid-column: 1 / -1;">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon pink"><i class="fas fa-ambulance"></i></div>
                        Nearby Ambulances & Services
                    </div>
                </div>
                <div class="widget-content">
                    <div style="display: grid; gap: 12px;">
                        <!-- Ambulance 1 (Closest) -->
                        <div style="padding: 12px; background: var(--lighter-pink); border-radius: 8px; border-left: 4px solid #ff6b9d; display: flex; justify-content: space-between; align-items: center;">
                            <div style="flex: 1;">
                                <div style="font-weight: 600; color: var(--text-dark); margin-bottom: 4px;">🚑 Ambulance Unit - AP-401</div>
                                <div style="font-size: 11px; color: var(--text-light); display: flex; gap: 15px;">
                                    <span>📍 2.3 km away</span>
                                    <span>⏱️ 3 minutes</span>
                                    <span>✓ Fully Equipped</span>
                                </div>
                                <div style="font-size: 11px; color: var(--primary-pink); margin-top: 4px; font-weight: 600;">Driver: Raj Kumar • Paramedic: Priya Singh</div>
                            </div>
                            <button style="background: var(--primary-pink); color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 12px; font-weight: 600; white-space: nowrap;">Track Live</button>
                        </div>

                        <!-- Ambulance 2 -->
                        <div style="padding: 12px; background: #fff3e0; border-radius: 8px; border-left: 4px solid #ff9800; display: flex; justify-content: space-between; align-items: center;">
                            <div style="flex: 1;">
                                <div style="font-weight: 600; color: var(--text-dark); margin-bottom: 4px;">🚑 Ambulance Unit - AP-402</div>
                                <div style="font-size: 11px; color: var(--text-light); display: flex; gap: 15px;">
                                    <span>📍 4.1 km away</span>
                                    <span>⏱️ 5 minutes</span>
                                    <span>✓ Fully Equipped</span>
                                </div>
                                <div style="font-size: 11px; color: #e65100; margin-top: 4px; font-weight: 600;">Driver: Ahmad Hassan • Paramedic: Fatima Ali</div>
                            </div>
                            <button style="background: #ff9800; color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 12px; font-weight: 600; white-space: nowrap;">Track Live</button>
                        </div>

                        <!-- Ambulance 3 -->
                        <div style="padding: 12px; background: #e3f2fd; border-radius: 8px; border-left: 4px solid #2196f3; display: flex; justify-content: space-between; align-items: center;">
                            <div style="flex: 1;">
                                <div style="font-weight: 600; color: var(--text-dark); margin-bottom: 4px;">🚑 Ambulance Unit - AP-403</div>
                                <div style="font-size: 11px; color: var(--text-light); display: flex; gap: 15px;">
                                    <span>📍 6.2 km away</span>
                                    <span>⏱️ 7 minutes</span>
                                    <span>✓ Fully Equipped</span>
                                </div>
                                <div style="font-size: 11px; color: #1565c0; margin-top: 4px; font-weight: 600;">Driver: Vikram Patel • Paramedic: Anjali Sharma</div>
                            </div>
                            <button style="background: #2196f3; color: white; border: none; padding: 8px 16px; border-radius: 6px; cursor: pointer; font-size: 12px; font-weight: 600; white-space: nowrap;">Track Live</button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Emergency Contacts -->
            <div class="widget-card">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon" style="background: #f44336; color: white;"><i class="fas fa-phone"></i></div>
                        Emergency Contacts
                    </div>
                </div>
                <div class="widget-content">
                    <div style="display: grid; gap: 10px;">
                        <div style="padding: 10px; background: #ffebee; border-radius: 8px; display: flex; justify-content: space-between; align-items: center;">
                            <div>
                                <div style="font-weight: 600; font-size: 13px; color: var(--text-dark);">🚑 Ambulance</div>
                                <div style="font-size: 11px; color: var(--text-light); margin-top: 2px;">Emergency Medical</div>
                            </div>
                            <button style="background: #f44336; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 11px; font-weight: 600;">108</button>
                        </div>
                        <div style="padding: 10px; background: #ffebee; border-radius: 8px; display: flex; justify-content: space-between; align-items: center;">
                            <div>
                                <div style="font-weight: 600; font-size: 13px; color: var(--text-dark);">🏥 Police</div>
                                <div style="font-size: 11px; color: var(--text-light); margin-top: 2px;">Emergency Services</div>
                            </div>
                            <button style="background: #f44336; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 11px; font-weight: 600;">100</button>
                        </div>
                        <div style="padding: 10px; background: #ffebee; border-radius: 8px; display: flex; justify-content: space-between; align-items: center;">
                            <div>
                                <div style="font-weight: 600; font-size: 13px; color: var(--text-dark);">👨‍⚕️ Poison Control</div>
                                <div style="font-size: 11px; color: var(--text-light); margin-top: 2px;">Emergency Poison</div>
                            </div>
                            <button style="background: #f44336; color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 11px; font-weight: 600;">1066</button>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Medical History for Emergency -->
            <div class="widget-card">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon blue"><i class="fas fa-file-medical"></i></div>
                        Quick Medical Info
                    </div>
                </div>
                <div class="widget-content">
                    <div style="display: grid; gap: 10px;">
                        <div style="padding: 10px; background: #e3f2fd; border-radius: 8px;">
                            <div style="font-size: 11px; color: var(--text-light); margin-bottom: 4px;">Blood Type</div>
                            <div style="font-size: 14px; font-weight: 700; color: #1565c0;">O+</div>
                        </div>
                        <div style="padding: 10px; background: #f3e5f5; border-radius: 8px;">
                            <div style="font-size: 11px; color: var(--text-light); margin-bottom: 4px;">Allergies</div>
                            <div style="font-size: 12px; font-weight: 600; color: #7b1fa2;">Penicillin, Shellfish</div>
                        </div>
                        <div style="padding: 10px; background: #e8f5e9; border-radius: 8px;">
                            <div style="font-size: 11px; color: var(--text-light); margin-bottom: 4px;">Current Medications</div>
                            <div style="font-size: 12px; font-weight: 600; color: #2e7d32;">Prenatal Vitamins</div>
                        </div>
                        <div style="padding: 10px; background: #fff3e0; border-radius: 8px;">
                            <div style="font-size: 11px; color: var(--text-light); margin-bottom: 4px;">Emergency Contact</div>
                            <div style="font-size: 12px; font-weight: 600; color: #e65100;">Mom: +91-9876543210</div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- SOS History -->
            <div class="widget-card" style="grid-column: 1 / -1;">
                <div class="widget-header">
                    <div class="widget-title">
                        <div class="widget-icon" style="background: #9c27b0; color: white;"><i class="fas fa-history"></i></div>
                        Emergency Response History
                    </div>
                </div>
                <div class="widget-content">
                    <div style="display: grid; gap: 10px;">
                        <div style="padding: 10px; background: #f3e5f5; border-radius: 8px; display: flex; justify-content: space-between; align-items: center; border-left: 3px solid #9c27b0;">
                            <div>
                                <div style="font-size: 12px; font-weight: 600; color: var(--text-dark);">✓ Emergency Response - Routine Check</div>
                                <div style="font-size: 11px; color: var(--text-light); margin-top: 2px;">Dec 10, 2024 • 2:45 PM • Completed</div>
                            </div>
                            <span style="background: #4caf50; color: white; padding: 4px 8px; border-radius: 4px; font-size: 10px; font-weight: 600;">Resolved</span>
                        </div>
                        <div style="padding: 10px; background: #fff3e0; border-radius: 8px; display: flex; justify-content: space-between; align-items: center; border-left: 3px solid #ff9800;">
                            <div>
                                <div style="font-size: 12px; font-weight: 600; color: var(--text-dark);">◐ False Alarm - System Test</div>
                                <div style="font-size: 11px; color: var(--text-light); margin-top: 2px;">Nov 28, 2024 • 10:30 AM • Cancelled</div>
                            </div>
                            <span style="background: #2196f3; color: white; padding: 4px 8px; border-radius: 4px; font-size: 10px; font-weight: 600;">Cancelled</span>
                        </div>
                        <div style="padding: 10px; background: #e8f5e9; border-radius: 8px; display: flex; justify-content: space-between; align-items: center; border-left: 3px solid #4caf50;">
                            <div>
                                <div style="font-size: 12px; font-weight: 600; color: var(--text-dark);">✓ Prenatal Emergency - Response Time 4:21</div>
                                <div style="font-size: 11px; color: var(--text-light); margin-top: 2px;">Nov 15, 2024 • 11:15 PM • Completed</div>
                            </div>
                            <span style="background: #4caf50; color: white; padding: 4px 8px; border-radius: 4px; font-size: 10px; font-weight: 600;">Resolved</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
}

// Trigger SOS Alert Function
function triggerSOS() {
    alert('🚨 SOS ALERT TRIGGERED!\\n\\n✓ Ambulance dispatched\\n✓ Nearest hospitals notified\\n✓ Emergency contacts called\\n✓ GPS location shared\\n\\nExpected arrival: 3-5 minutes');
}

window.renderSOSPage = renderSOSPage;

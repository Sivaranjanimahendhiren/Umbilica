# UMBILICA Chatbot - Questions Quick Reference

## 🎯 10 Essential Test Questions (Copy & Paste)

### 1️⃣ GREETING
```
Hello
```
**Expected**: Welcome message with available topics

---

### 2️⃣ PREGNANCY SYMPTOM
```
I have morning sickness
```
**Expected**: Week 4-6 onset, management tips, when to call doctor

---

### 3️⃣ NUTRITION
```
What should I eat during pregnancy?
```
**Expected**: Iron, calcium, folic acid, foods to avoid

---

### 4️⃣ WEIGHT GAIN
```
How much weight should I gain?
```
**Expected**: BMI chart, timeline, where weight goes

---

### 5️⃣ EXERCISE
```
Is it safe to exercise?
```
**Expected**: Benefits, safe exercises, unsafe exercises, warning signs

---

### 6️⃣ HEALTH CONDITION
```
What is gestational diabetes?
```
**Expected**: 2-10% incidence, screening, management, risks

---

### 7️⃣ FETAL DEVELOPMENT
```
How does my baby develop?
```
**Expected**: Week-by-week breakdown, all 3 trimesters, size comparisons

---

### 8️⃣ LABOR SIGNS
```
What are signs of labor?
```
**Expected**: Braxton Hicks, lightening, mucus plug, true contractions, when to call

---

### 9️⃣ BREASTFEEDING
```
How do I breastfeed?
```
**Expected**: Positioning, latch, frequency, common problems + solutions

---

### 🔟 EMERGENCY
```
When should I call my doctor?
```
**Expected**: 10+ reasons to call, 8+ ER emergency signs

---

## 📚 All Available Topics (56 Questions Total)

| # | Topic | Sample Question |
|---|-------|-----------------|
| 1 | Greetings | "Hello" |
| 2 | Pregnancy Basics | "What is pregnancy?" |
| 3 | Morning Sickness | "I feel so nauseous" |
| 4 | Fatigue | "I'm exhausted all the time" |
| 5 | Nutrition | "What should I eat?" |
| 6 | Foods to Avoid | "What foods should I avoid?" |
| 7 | Weight Gain | "How much should I gain?" |
| 8 | Exercise Safety | "Is exercise safe?" |
| 9 | Gestational Diabetes | "What is gestational diabetes?" |
| 10 | GDM Management | "How do I manage GDM?" |
| 11 | Preeclampsia | "What is preeclampsia?" |
| 12 | Preeclampsia Symptoms | "I have severe headache and vision changes" |
| 13 | Maternal Anemia | "What is anemia?" |
| 14 | Anemia Management | "What about iron supplements?" |
| 15 | Prenatal Care | "When should I visit doctor?" |
| 16 | Ultrasound | "What does ultrasound show?" |
| 17 | Fetal Development | "How does baby develop?" |
| 18 | Fetal Size | "How big is baby at 20 weeks?" |
| 19 | Labor Signs | "What are labor signs?" |
| 20 | When to Go to Hospital | "When should I go to hospital?" |
| 21 | Contractions | "What are contractions?" |
| 22 | Postpartum Recovery | "What happens after delivery?" |
| 23 | Postpartum Pain | "How long is recovery?" |
| 24 | Postpartum Bleeding | "Is heavy bleeding normal?" |
| 25 | Breastfeeding Basics | "How do I breastfeed?" |
| 26 | Breast Engorgement | "My breasts are very sore" |
| 27 | Mastitis | "I think I have mastitis" |
| 28 | Feeding Frequency | "How often should I feed?" |
| 29 | Neonatal Jaundice | "What is jaundice?" |
| 30 | Baby Feeding | "How often should baby eat?" |
| 31 | SIDS Prevention | "How do I prevent SIDS?" |
| 32 | Vaccinations | "What vaccines does baby need?" |
| 33 | Infant Fever | "My baby has a fever" |
| 34 | Postpartum Depression | "I feel sad after delivery" |
| 35 | Baby Blues | "I can't stop crying" |
| 36 | Emergency Guide | "When should I call doctor?" |
| + | 20 more variations | (Different keywords, same answers) |

---

## 🔄 Keyword Variations (These Also Work)

### For MORNING SICKNESS:
- "I feel nauseous"
- "I'm throwing up"
- "Morning sickness" ✓
- "I have nausea"
- "Vomiting"

### For FATIGUE:
- "I'm so tired"
- "I'm exhausted"
- "No energy"
- "Fatigue" ✓
- "I can't stay awake"

### For NUTRITION:
- "What should I eat"
- "Food advice"
- "Diet" ✓
- "Nutrition" ✓
- "What's healthy to eat"

### For GESTATIONAL DIABETES:
- "GDM" ✓
- "Gestational diabetes" ✓
- "Blood sugar"
- "Glucose" ✓
- "Do I have diabetes"

### For PREECLAMPSIA:
- "High blood pressure"
- "BP" ✓
- "Swelling" ✓
- "Headache and vision changes"
- "Preeclampsia" ✓

### For BREASTFEEDING:
- "Breast milk" ✓
- "Latch" ✓
- "Nursing" ✓
- "Breastfeed" ✓
- "Breast problems"

---

## ⏱️ Expected Timing

Each response should appear in **< 2 seconds**:

```
✅ < 1 second = Perfect (using local knowledge base)
✅ 1-2 seconds = Good (might be loading API)
⚠️ 2-5 seconds = Acceptable (API delay)
❌ > 5 seconds = Too slow (check connection)
❌ No response = Error (check implementation)
```

---

## 📋 Response Checklist

For each answer received, verify:

```
✓ Response appears (not stuck loading)
✓ Response is formatted (bullets, emojis, structure)
✓ Response is detailed (not 1-line answers)
✓ Response is relevant (matches question)
✓ Response is accurate (medical facts correct)
```

---

## 🎓 Topic Breakdown

### PREGNANCY & HEALTH (20 Qs)
- Basics: Trimesters, symptoms, development
- Conditions: GDM, preeclampsia, anemia
- Care: Prenatal visits, ultrasounds, tests

### LIFESTYLE (10 Qs)
- Nutrition: Foods, weight gain, meals
- Exercise: Safe activities, what to avoid
- Self-care: Rest, stress, emotions

### LABOR & DELIVERY (8 Qs)
- Signs: Contractions, mucus plug, labor start
- Timeline: When to call doctor, hospital arrival
- Pain: Management, options

### POSTPARTUM & BABY (18 Qs)
- Recovery: Timeline, pain, bleeding, emotions
- Breastfeeding: Latch, frequency, problems
- Baby care: Feeding, sleep, vaccines, fever
- Mental health: Baby blues, postpartum depression

### EMERGENCY (Variable)
- When to call doctor (10+ reasons)
- When to go to ER (8+ signs)
- 911 emergency triggers

---

## 🔧 Troubleshooting

### If response is too short:
- Try more specific question
- Example: Instead of "pregnant", try "What is pregnancy?"

### If response doesn't match:
- Check spelling (should be close enough)
- Try keyword from topic list above
- Try natural language variation

### If no response appears:
- Check internet connection
- Verify chatbot element loads
- Try refreshing page
- Check browser console for errors

### If response is very slow:
- Might be using Google Generative AI API
- Local knowledge base should be instant
- Check internet speed

---

## 📊 Testing Results Template

**Test Date**: ____________  
**Tester**: ____________  
**Environment**: [ ] Live Vercel [ ] Local Dev [ ] Browser: ____________

| Question # | Question Asked | Response Time | Response Quality | Pass/Fail |
|------------|---|---|---|---|
| 1 | Hello | ___ sec | ⭐⭐⭐ | ✅/❌ |
| 2 | Morning sickness | ___ sec | ⭐⭐⭐ | ✅/❌ |
| 3 | Nutrition | ___ sec | ⭐⭐⭐ | ✅/❌ |
| 4 | Weight gain | ___ sec | ⭐⭐⭐ | ✅/❌ |
| 5 | Exercise | ___ sec | ⭐⭐⭐ | ✅/❌ |
| 6 | GDM | ___ sec | ⭐⭐⭐ | ✅/❌ |
| 7 | Development | ___ sec | ⭐⭐⭐ | ✅/❌ |
| 8 | Labor signs | ___ sec | ⭐⭐⭐ | ✅/❌ |
| 9 | Breastfeeding | ___ sec | ⭐⭐⭐ | ✅/❌ |
| 10 | Emergency | ___ sec | ⭐⭐⭐ | ✅/❌ |

**Overall Score**: ___ / 10 passed  
**Notes**: ____________

---

## 📞 Support Documentation

For detailed information, see:
- 📄 `CHATBOT_TESTING_QUESTIONS.md` - Full 56 questions with expected responses
- 📄 `QUICK_CHATBOT_TEST.txt` - Quick reference for 10 essential questions
- 📄 `CHATBOT_SAMPLE_QUESTIONS.md` - Categorized Q&A with explanations
- 📄 `UMBILICA_COMPLETE_DOCUMENTATION.md` - Full project documentation

---

## ✅ Ready to Test!

**Next Steps:**
1. Copy a question from above
2. Paste into chatbot
3. Verify response matches expected format
4. Rate response quality
5. Repeat for all questions

**Success = 10+ working questions in < 2 seconds each! 🎉**

---

**Version**: 1.0.0  
**Last Updated**: December 2024  
**Status**: Ready for Testing ✅


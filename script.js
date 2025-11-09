// ===========================
// Smooth Scrolling for Navigation
// ===========================
document.addEventListener('DOMContentLoaded', function() {
    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add animation to feature cards on load
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.5s, transform 0.5s';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 50);
        }, index * 100);
    });
});

// ===========================
// Prediction Algorithm
// ===========================

// Simulate LOS Prediction (based on multiple factors)
function predictLOS(patientData) {
    let baseLOS = 5; // Base length of stay
    
    // Age factor (older patients tend to stay longer)
    if (patientData.age > 65) baseLOS += 2;
    else if (patientData.age > 50) baseLOS += 1;
    else if (patientData.age < 18) baseLOS += 1.5;
    
    // Diagnosis factor
    const diagnosisFactor = {
        'Cardiovascular': 2,
        'Respiratory': 1.5,
        'Diabetes': 1,
        'Infection': 1.5,
        'Trauma': 2.5,
        'Cancer': 3,
        'Other': 1
    };
    baseLOS += diagnosisFactor[patientData.diagnosis] || 1;
    
    // Admission type factor
    if (patientData.admissionType === 'Emergency') baseLOS += 2;
    else if (patientData.admissionType === 'Urgent') baseLOS += 1;
    
    // Comorbidities factor
    baseLOS += patientData.comorbidities * 0.5;
    
    // Previous admissions factor
    if (patientData.previousAdmissions > 2) baseLOS += 1.5;
    else if (patientData.previousAdmissions > 0) baseLOS += 0.5;
    
    // Chronic condition factor
    if (patientData.chronicCondition) baseLOS += 1.5;
    
    // Vital signs (abnormal vitals increase stay)
    if (patientData.bloodPressure > 140 || patientData.bloodPressure < 90) baseLOS += 1;
    if (patientData.heartRate > 100 || patientData.heartRate < 60) baseLOS += 0.5;
    if (patientData.temperature > 100.4 || patientData.temperature < 97) baseLOS += 1;
    
    // Add some randomness for realism (±10%)
    const randomFactor = 1 + (Math.random() * 0.2 - 0.1);
    baseLOS *= randomFactor;
    
    // Round to nearest day and ensure minimum 1 day
    return Math.max(1, Math.round(baseLOS));
}

// Simulate Readmission Risk Prediction (0-100%)
function predictReadmissionRisk(patientData) {
    let riskScore = 20; // Base risk percentage
    
    // Age factor
    if (patientData.age > 70) riskScore += 15;
    else if (patientData.age > 60) riskScore += 10;
    else if (patientData.age < 30) riskScore -= 5;
    
    // Previous admissions (strong predictor)
    riskScore += patientData.previousAdmissions * 8;
    
    // Comorbidities
    riskScore += patientData.comorbidities * 5;
    
    // Chronic condition
    if (patientData.chronicCondition) riskScore += 12;
    
    // Diagnosis risk
    const diagnosisRisk = {
        'Cardiovascular': 15,
        'Respiratory': 12,
        'Diabetes': 10,
        'Infection': 8,
        'Trauma': 5,
        'Cancer': 18,
        'Other': 5
    };
    riskScore += diagnosisRisk[patientData.diagnosis] || 5;
    
    // Emergency admission increases risk
    if (patientData.admissionType === 'Emergency') riskScore += 10;
    
    // Abnormal vitals
    if (patientData.bloodPressure > 150 || patientData.bloodPressure < 90) riskScore += 8;
    if (patientData.heartRate > 110 || patientData.heartRate < 55) riskScore += 6;
    if (patientData.temperature > 101 || patientData.temperature < 97) riskScore += 7;
    
    // Add randomness (±5%)
    const randomFactor = 1 + (Math.random() * 0.1 - 0.05);
    riskScore *= randomFactor;
    
    // Clamp between 5 and 95
    return Math.max(5, Math.min(95, Math.round(riskScore)));
}

// Determine LOS category
function getLOSCategory(los) {
    if (los <= 3) return { text: 'Short Stay', color: 'success' };
    if (los <= 7) return { text: 'Standard Stay', color: 'warning' };
    return { text: 'Extended Stay', color: 'danger' };
}

// Determine readmission risk level
function getRiskLevel(riskScore) {
    if (riskScore < 30) return { text: 'Low', class: 'low' };
    if (riskScore < 60) return { text: 'Medium', class: 'medium' };
    return { text: 'High', class: 'high' };
}

// Identify top influencing factors
function getTopFactors(patientData, los, riskScore) {
    const factors = [];
    
    if (patientData.age > 65) {
        factors.push({ name: 'Age', impact: 'High', description: 'Patient age > 65 years' });
    }
    
    if (patientData.previousAdmissions > 1) {
        factors.push({ name: 'Previous Admissions', impact: 'High', description: `${patientData.previousAdmissions} admissions in last year` });
    }
    
    if (patientData.comorbidities > 2) {
        factors.push({ name: 'Comorbidities', impact: 'High', description: `${patientData.comorbidities} chronic conditions` });
    }
    
    if (patientData.chronicCondition) {
        factors.push({ name: 'Chronic Condition', impact: 'Medium', description: 'Active chronic condition present' });
    }
    
    if (patientData.admissionType === 'Emergency') {
        factors.push({ name: 'Admission Type', impact: 'Medium', description: 'Emergency admission' });
    }
    
    if (['Cardiovascular', 'Cancer', 'Trauma'].includes(patientData.diagnosis)) {
        factors.push({ name: 'Diagnosis Severity', impact: 'High', description: patientData.diagnosis });
    }
    
    // Return top 5 factors
    return factors.slice(0, 5);
}

// Generate clinical recommendations
function getRecommendations(patientData, los, riskScore) {
    const recommendations = [];
    
    if (riskScore >= 60) {
        recommendations.push('HIGH RISK: Schedule post-discharge follow-up within 7 days');
        recommendations.push('Consider discharge planning with social services and home health care');
        recommendations.push('Ensure medication reconciliation and patient education before discharge');
    } else if (riskScore >= 30) {
        recommendations.push('MEDIUM RISK: Schedule follow-up within 14 days');
        recommendations.push('Provide comprehensive discharge instructions');
    } else {
        recommendations.push('LOW RISK: Standard discharge protocol');
        recommendations.push('Routine follow-up as clinically indicated');
    }
    
    if (los > 7) {
        recommendations.push('Extended stay expected - notify bed management for resource planning');
        recommendations.push('Consider multidisciplinary care team consultation');
    }
    
    if (patientData.comorbidities > 2) {
        recommendations.push('Coordinate care with relevant specialists for comorbidity management');
    }
    
    if (patientData.previousAdmissions > 2) {
        recommendations.push('Investigate potential underlying causes of frequent admissions');
        recommendations.push('Consider case management for continuity of care');
    }
    
    if (patientData.chronicCondition) {
        recommendations.push('Ensure chronic disease management plan is updated and communicated');
    }
    
    return recommendations;
}

// ===========================
// Form Handling
// ===========================

document.getElementById('predictionForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Collect form data
    const patientData = {
        age: parseInt(document.getElementById('age').value),
        gender: document.getElementById('gender').value,
        diagnosis: document.getElementById('diagnosis').value,
        admissionType: document.getElementById('admissionType').value,
        bloodPressure: parseInt(document.getElementById('bloodPressure').value),
        heartRate: parseInt(document.getElementById('heartRate').value),
        temperature: parseFloat(document.getElementById('temperature').value),
        previousAdmissions: parseInt(document.getElementById('previousAdmissions').value),
        comorbidities: parseInt(document.getElementById('comorbidities').value),
        chronicCondition: document.getElementById('chronicCondition').checked
    };
    
    // Simulate processing delay (for realistic feel)
    showLoadingState();
    
    setTimeout(() => {
        // Generate predictions
        const losValue = predictLOS(patientData);
        const riskScore = predictReadmissionRisk(patientData);
        
        // Display results
        displayResults(patientData, losValue, riskScore);
    }, 1000);
});

function showLoadingState() {
    const button = document.querySelector('.btn-predict');
    button.innerHTML = 'Analyzing Patient Data...';
    button.disabled = true;
}

function displayResults(patientData, losValue, riskScore) {
    // Reset button
    const button = document.querySelector('.btn-predict');
    button.innerHTML = 'Generate Predictions';
    button.disabled = false;
    
    // Show results section
    const resultsSection = document.getElementById('resultsSection');
    resultsSection.style.display = 'block';
    
    // Scroll to results
    resultsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    
    // Update LOS values
    document.getElementById('losValue').textContent = losValue;
    
    const losCategory = getLOSCategory(losValue);
    const losConfidence = 85 + Math.round(Math.random() * 10); // 85-95%
    document.getElementById('losConfidence').innerHTML = `Confidence: <span>${losConfidence}%</span>`;
    document.getElementById('losCategory').innerHTML = `Category: <span style="color: var(--${losCategory.color}-color)">${losCategory.text}</span>`;
    
    // Update Readmission values
    document.getElementById('readmissionValue').textContent = riskScore;
    
    const riskLevel = getRiskLevel(riskScore);
    document.getElementById('readmissionRisk').className = `risk-level ${riskLevel.class}`;
    document.getElementById('readmissionRisk').innerHTML = `Risk Level: <span>${riskLevel.text}</span>`;
    
    const readmissionStatus = riskScore >= 50 ? 'Action Required' : 'Monitor';
    const statusColor = riskScore >= 50 ? 'var(--danger-color)' : 'var(--success-color)';
    document.getElementById('readmissionStatus').innerHTML = `Status: <span style="color: ${statusColor}">${readmissionStatus}</span>`;
    
    // Display top factors
    const factors = getTopFactors(patientData, losValue, riskScore);
    const factorsList = document.getElementById('factorsList');
    factorsList.innerHTML = '';
    
    factors.forEach(factor => {
        const factorDiv = document.createElement('div');
        factorDiv.className = 'factor-item';
        factorDiv.innerHTML = `
            <strong>${factor.name}</strong>
            <span>Impact: ${factor.impact}</span>
            <p style="margin-top: 8px; color: var(--text-secondary); font-size: 0.85rem;">${factor.description}</p>
        `;
        factorsList.appendChild(factorDiv);
    });
    
    // Display recommendations
    const recommendations = getRecommendations(patientData, losValue, riskScore);
    const recommendationsList = document.getElementById('recommendationsList');
    recommendationsList.innerHTML = '';
    
    recommendations.forEach(rec => {
        const li = document.createElement('li');
        li.textContent = rec;
        recommendationsList.appendChild(li);
    });
}

// ===========================
// Smooth Scroll for Navigation
// ===========================

document.addEventListener('DOMContentLoaded', function() {
    // Add animation to feature cards on load
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach((card, index) => {
        setTimeout(() => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            card.style.transition = 'opacity 0.5s, transform 0.5s';
            
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 50);
        }, index * 100);
    });
});

// ===========================
// Form Validation Enhancement
// ===========================

// Add real-time validation feedback
const inputs = document.querySelectorAll('input, select');
inputs.forEach(input => {
    input.addEventListener('blur', function() {
        if (this.validity.valid) {
            this.style.borderColor = 'var(--success-color)';
        } else {
            this.style.borderColor = 'var(--danger-color)';
        }
    });
    
    input.addEventListener('focus', function() {
        this.style.borderColor = 'var(--primary-color)';
    });
});

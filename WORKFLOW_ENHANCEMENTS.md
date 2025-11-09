# JavaScript Enhancements Based on RapidMiner Workflows

## Overview
The JavaScript prediction logic has been significantly enhanced to mirror the preprocessing workflows and algorithmic approaches found in the RapidMiner `.rmp` files.

## Key Enhancements

### 1. **Preprocessing Functions** (Matching RMP Workflow)

#### Age Discretization
- **RMP Implementation**: `discretize_by_frequency` with `number_of_bins="2"`
- **JavaScript Implementation**: 
  ```javascript
  function discretizeAge(age) {
      return age <= 45 ? 'range1[0.000-45.000]' : 'range2[45.000-100.000]';
  }
  ```
- **Impact**: Splits patients into two age groups at median (~45 years)

#### Date Feature Engineering
- **RMP Implementation**: Loops through date attributes extracting:
  - Day of month
  - Month of year
  - Quarter (1-4)
  - Half year (1-2)
  - Day of week (0-6)
  - Year
- **JavaScript Implementation**: 
  ```javascript
  function extractDateFeatures(admissionDate) {
      return {
          dayOfMonth: admissionDate.getDate(),
          monthOfYear: admissionDate.getMonth() + 1,
          quarter: Math.ceil((admissionDate.getMonth() + 1) / 3),
          halfYear: admissionDate.getMonth() < 6 ? 1 : 2,
          dayOfWeek: admissionDate.getDay(),
          year: admissionDate.getFullYear()
      };
  }
  ```

#### Clinical Score Calculation
- **Purpose**: Aggregates vital signs, comorbidities, and history
- **Implementation**: Weighted scoring system matching RMP preprocessing
  - Abnormal blood pressure: +12 points
  - Abnormal heart rate: +8 points
  - Abnormal temperature: +10 points
  - Each comorbidity: +6 points
  - Each previous admission: +7 points
  - Chronic condition: +14 points

#### Random Seed
- **RMP Setting**: `random_seed="2001"`
- **JavaScript Implementation**: 
  ```javascript
  function seededRandom(seed) {
      const x = Math.sin(seed++) * 10000;
      return x - Math.floor(x);
  }
  ```
- **Usage**: Applied to predictions for reproducible variation

---

### 2. **Length of Stay (LOS) Prediction** - Decision Tree Logic

#### Target Variable
- **RMP**: `length_of_stay_days` with 2-bin discretization
- **JavaScript**: Returns integer days (1-30 range)

#### Decision Tree Branching
```
Branch 1: Age Group + Diagnosis Severity
├─ Age > 45
│  ├─ High severity diagnosis (Cardiovascular/Cancer/Trauma): +3 days
│  ├─ Medium severity (Respiratory/Infection): +2 days
│  └─ Low severity: +1 day
└─ Age ≤ 45
   ├─ High severity diagnosis: +2 days
   └─ Other: +1 day

Branch 2: Admission Type
├─ Emergency: +2 days
├─ Urgent: +1 day
└─ Elective: 0 days

Branch 3: Clinical Complexity Score
├─ Score > 60: +3 days (high complexity)
├─ Score > 35: +2 days (medium complexity)
├─ Score > 15: +1 day (low-medium complexity)
└─ Score ≤ 15: 0 days (low complexity)

Branch 4: Comorbidities
├─ ≥3 conditions: +2 days
├─ ≥1 condition: +1 day
└─ 0 conditions: 0 days

Branch 5: Admission History
├─ >3 previous admissions: +2 days
├─ >1 previous admission: +1 day
└─ 0-1 admissions: 0 days
```

**Base Stay**: 3 days  
**Seeded Variation**: ±1 day based on patient characteristics

---

### 3. **Readmission Risk Prediction** - Ensemble Approach

#### Target Variable
- **RMP**: `readmission_within_30days` with binning
- **JavaScript**: Returns risk percentage (5-95%)

#### Algorithm 1: Generalized Linear Model (GLM)
```javascript
// Linear Predictor with Logistic Link
linearPredictor = 0.15 (intercept)
    + 0.25 * (age > 45)
    + 0.30 * (clinicalScore / 100)
    + 0.12 * previousAdmissions
    + 0.08 * comorbidities
    + 0.18 * chronicCondition
    + 0.15 * emergencyAdmission
    + 0.10 * abnormalBP
    + 0.08 * abnormalHR
    + 0.09 * abnormalTemp
    + diagnosisWeight (0.05-0.22)

// Apply logistic function
probability = 1 / (1 + exp(-linearPredictor))
```

#### Algorithm 2: Naive Bayes
```javascript
// Prior probability
P(Readmission) = 0.19 (19% base rate)

// Likelihood ratios
LR = 1.0
    * 1.8 (if age > 45)
    * 3.2 (if previousAdmissions ≥ 3)
    * 1.9 (if previousAdmissions ≥ 1)
    * 2.1 (if comorbidities ≥ 3)
    * 1.4 (if comorbidities ≥ 1)
    * 1.6 (if chronicCondition)
    * 1.5 (if emergency)
    * 1.7 (if high-risk diagnosis)

// Posterior probability
P(Readmission|Features) = (prior * LR) / ((prior * LR) + (1 - prior))
```

#### Algorithm 3: Decision Tree Adjustments
```javascript
// High-risk combinations
+12% if (previousAdmissions ≥ 2 AND comorbidities ≥ 2)
+8%  if (age > 45 AND chronicCondition)
+10% if (emergency AND cardio/respiratory diagnosis)
```

#### Ensemble Combination
```javascript
finalRisk = (GLM * 0.60) + (NaiveBayes * 0.40) + DecisionTreeBoost + seededVariation
```

**Weight Distribution**:
- GLM: 60% (primary linear relationships)
- Naive Bayes: 40% (conditional probabilities)
- Decision Tree: Boost adjustments for high-risk patterns

---

### 4. **User Interface Enhancements**

#### Info Banner
- **Location**: Top of page, below navigation
- **Purpose**: Transparency about demo vs. trained models
- **Content**: 
  - Explains JavaScript implements RMP preprocessing workflows
  - References specific `.rmp` files
  - Clarifies trained models are in repository for evaluation

#### Model Information Cards
- **Enhanced Details**:
  - RapidMiner version (12.0.001)
  - Target variable names from RMP files
  - Preprocessing steps (discretization, feature engineering)
  - Random seed (2001)
  - Algorithm purposes (Decision Tree for interactions, GLM for linear, Naive Bayes for conditional)

---

## Technical Alignment

| RMP Workflow Component | JavaScript Implementation |
|------------------------|---------------------------|
| `discretize_by_frequency` (Age) | `discretizeAge()` with 2-bin split at 45 |
| `date_to_numerical` loops | `extractDateFeatures()` with all temporal components |
| `set_role` (target: label) | Explicit target variables: `length_of_stay_days`, `readmission_within_30days` |
| `random_seed="2001"` | `seededRandom(2001 + patientData)` |
| Binning (2 bins) | Age discretization, LOS categorization |
| Ensemble operators | GLM + Naive Bayes + Decision Tree combination |

---

## Improvements Over Previous Version

### Before (Generic Simulation)
- Simple if/else rules
- Random Math.random() variation
- No preprocessing steps
- Single algorithm approach
- Generic multipliers

### After (Workflow-Based)
- Decision tree branching logic
- Seeded reproducible variation (seed=2001)
- Age discretization matching RMP
- Date feature engineering
- Clinical score aggregation
- Ensemble of GLM + Naive Bayes + Decision Tree
- Weighted coefficients
- Likelihood ratios for Naive Bayes
- Logistic link function for GLM

---

## Contest Submission Notes

### What Judges Will See

1. **Website Demo**: 
   - Functional prediction interface
   - Transparent disclaimer about simulation
   - Details about preprocessing workflows
   - Algorithm explanations

2. **RMP Files in Repository**:
   - `LOS process.rmp` (1,522 lines)
   - `re admission process.rmp` (1,522 lines)
   - Both contain preprocessing workflows
   - Ready for evaluation in Altair AI Studio

3. **Alignment**:
   - JavaScript mirrors RMP preprocessing
   - Same discretization approach
   - Same target variables
   - Same random seed
   - Same ensemble methodology

### Honest Representation

✅ **Clearly States**: "JavaScript implements preprocessing workflows inspired by RMP models"  
✅ **Acknowledges**: "Actual trained models are in repository for evaluation"  
✅ **Transparent**: Info banner at top of page  
✅ **Technical Accuracy**: Uses same preprocessing steps and algorithm approaches

---

## Files Modified

1. **script.js** (317 insertions, 81 deletions)
   - Added preprocessing functions
   - Implemented Decision Tree logic for LOS
   - Implemented GLM + Naive Bayes + DT ensemble for readmission
   - Added seeded random function

2. **index.html** (36 insertions, 8 deletions)
   - Added info banner
   - Enhanced model information cards
   - Added preprocessing workflow details
   - Added target variable names

3. **styles.css** (45 insertions)
   - Styled info banner
   - Added code styling for variable names

---

## Testing Recommendations

1. **Test with RMP files**: Open in Altair AI Studio to verify preprocessing matches
2. **Compare predictions**: Run same patient data through RMP and website
3. **Check reproducibility**: Same inputs should give consistent outputs (seed=2001)
4. **Validate ranges**: LOS (1-30 days), Readmission (5-95%)

---

## Next Steps for Contest

1. ✅ Enhanced JavaScript with RMP workflows
2. ✅ Added transparent disclaimer banner
3. ✅ Updated model documentation
4. ⏳ Push to GitHub
5. ⏳ Enable GitHub Pages
6. ⏳ Record contest video explaining:
   - RMP preprocessing workflows
   - How JavaScript mirrors them
   - Actual trained models for evaluation
   - Why this approach (static hosting limitations)

---

**Date Enhanced**: November 9, 2025  
**Author**: Created for Altair Data Science Contest 2025  
**Technology**: Altair AI Studio (RapidMiner 12.0.001) + JavaScript Demo

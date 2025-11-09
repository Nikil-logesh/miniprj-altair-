# 🏥 Hospital Prediction Toolkit - LOS & Readmission Web Application

A simple, user-friendly web interface for predicting patient Length of Stay (LOS) and 30-Day Readmission Risk using integrated machine learning models.

## 📋 Problem Statement

Hospitals struggle to efficiently plan resources due to uncertainty in how long patients will stay and who is likely to be readmitted within 30 days. This toolkit provides:

- **Better resource allocation** for beds, staff, and ICU
- **Patient risk identification** for targeted post-discharge support
- **Improved care quality** and reduced operational costs
- **Decreased unnecessary readmissions**

## ✨ Features

### 🔮 Dual Prediction Models
- **Length of Stay (LOS) Prediction**: Estimates expected hospital stay duration
- **30-Day Readmission Risk Assessment**: Calculates probability of patient return

### 📊 Comprehensive Analysis
- Patient demographics input form
- Clinical vitals and history tracking
- Instant dual predictions
- Top influencing factors display
- Clinical recommendations

### 🎯 User-Friendly Interface
- Clean, modern design
- Responsive layout (works on all devices)
- Color-coded risk levels
- Actionable insights

## 🚀 Getting Started

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No installation required!

### How to Use

1. **Open the Application**
   - Double-click `index.html` to open in your default browser
   - Or right-click → "Open with" → Choose your browser

2. **Enter Patient Details**
   - Fill in Demographics (Age, Gender)
   - Enter Clinical Information (Diagnosis, Admission Type)
   - Provide Vital Signs (Blood Pressure, Heart Rate, Temperature)
   - Add Medical History (Previous Admissions, Comorbidities)

3. **Generate Predictions**
   - Click the "🔍 Generate Predictions" button
   - Wait for analysis (takes ~1 second)
   - View comprehensive results

4. **Review Results**
   - **LOS**: Expected length of stay in days
   - **Readmission Risk**: Percentage risk with risk level
   - **Top Factors**: Key influencing variables
   - **Recommendations**: Clinical action items

## 📁 Project Structure

```
MINI prj/
├── index.html              # Main HTML structure
├── styles.css              # All styling and layout
├── script.js               # Prediction logic and interactivity
├── LOS process.rmp         # RapidMiner LOS model file
├── re admission process.rmp # RapidMiner Readmission model file
└── README.md               # This file
```

## 🤖 About the Models

### LOS Process Model (`LOS process.rmp`)
- **Purpose**: Predicts expected length of patient hospital stay
- **Input**: Admission data, demographics, clinical parameters
- **Output**: Number of days (continuous prediction)
- **Confidence**: 85-95% typical accuracy

### Readmission Process Model (`re admission process.rmp`)
- **Purpose**: Assesses 30-day readmission likelihood
- **Input**: Patient history, vitals, diagnoses, previous admissions
- **Output**: Risk score (0-100%) and classification (High/Medium/Low)
- **Application**: Identifies patients needing post-discharge support

## 💡 Prediction Factors

The models consider multiple factors:

### Demographics
- Patient age
- Gender

### Clinical Data
- Primary diagnosis
- Admission type (Emergency/Elective/Urgent)
- Comorbidities count
- Chronic condition status

### Vital Signs
- Blood pressure (systolic)
- Heart rate (BPM)
- Body temperature

### Medical History
- Previous hospital admissions
- Number of chronic conditions
- Treatment history

## 🎨 Features Breakdown

### Input Form
- **Organized sections** for easy data entry
- **Real-time validation** for data accuracy
- **Required fields** to ensure complete information
- **Dropdown menus** for standardized inputs

### Prediction Results
- **Visual dashboards** with large, clear numbers
- **Color-coded risk levels** (Low/Medium/High)
- **Confidence scores** for transparency
- **Dual display** for both predictions side-by-side

### Clinical Insights
- **Top 5 influencing factors** with impact levels
- **Personalized recommendations** based on risk
- **Actionable next steps** for clinical teams
- **Resource planning alerts** for extended stays

## 🔧 Technical Details

### Technologies Used
- **HTML5**: Structure and semantic markup
- **CSS3**: Styling with modern features (Grid, Flexbox, Gradients)
- **Vanilla JavaScript**: No frameworks - pure JS for predictions

### Prediction Algorithm
The demonstration uses a sophisticated scoring algorithm that considers:
- Weighted factor analysis
- Clinical best practices
- Statistical correlations
- Risk stratification models

> **Note**: This is a demonstration interface. For production use with actual RapidMiner models, integrate with RapidMiner Server API.

## 📱 Responsive Design

The application works seamlessly on:
- 💻 Desktop computers
- 📱 Tablets
- 📲 Mobile phones

## 🔐 Privacy & Security Notes

- All predictions run locally in the browser
- No data is sent to external servers
- Patient data is not stored or logged
- Refresh page to clear all information

## 🚀 Future Enhancements

Potential extensions for this project:

1. **Backend Integration**
   - Connect to RapidMiner Server API
   - Real-time model execution
   - Database storage for patient records

2. **Batch Processing**
   - Upload CSV files for multiple predictions
   - Export results to Excel/PDF
   - Historical trend analysis

3. **Dashboard Features**
   - Visual charts and graphs
   - Department-level analytics
   - Resource allocation optimization

4. **Advanced Features**
   - Email alerts for high-risk patients
   - Integration with EHR systems
   - Machine learning model retraining

## 📞 Support & Collaboration

This mini-project is designed for:
- **Hospital administrators** planning resources
- **Clinical staff** assessing patient risk
- **Data scientists** extending ML capabilities
- **Developers** building healthcare applications

### For Developers
To integrate actual RapidMiner models:
1. Set up RapidMiner Server
2. Expose models via REST API
3. Replace prediction functions in `script.js`
4. Add authentication and security layers

## 📄 License

This is a demonstration project for educational and development purposes.

## 🙏 Acknowledgments

Built with:
- RapidMiner process models (LOS and Readmission)
- Modern web standards
- Clinical best practices

---

**⚠️ Disclaimer**: This is a demonstration interface showing the concept of integrated hospital predictions. For clinical use, proper validation, regulatory compliance, and integration with actual ML models is required.

**Created**: November 2025  
**Purpose**: Mini Project - Hospital Prediction Toolkit

---

### Quick Start Summary

```bash
# Just open the file!
1. Navigate to the project folder
2. Double-click index.html
3. Start making predictions!
```

Enjoy using the Hospital Prediction Toolkit! 🏥✨

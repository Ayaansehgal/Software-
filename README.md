# Dengue Early Warning System

A **climate-driven early dengue outbreak detection system** with an integrated machine learning pipeline. This system provides early outbreak risk prediction, practical usability for public health decision-making, and interpretable outputs.

![Dashboard Preview](https://via.placeholder.com/800x400?text=Dengue+Early+Warning+Dashboard)

## ✨ Features

- **🔮 Outbreak Risk Prediction** - Predicts dengue outbreak risk 1-4 weeks ahead
- **📊 Interactive Dashboard** - Premium dark-themed UI with real-time visualizations
- **🧠 Multiple ML Models** - XGBoost, Random Forest, and LSTM support
- **🔍 Explainable AI** - SHAP-based feature importance and natural language explanations
- **📈 Climate Integration** - Incorporates temperature, rainfall, and humidity data
- **🎚️ Tunable Thresholds** - Adjustable sensitivity for alert generation
- **📁 Flexible Data Input** - Supports OpenDengue, DengAI, and custom CSV formats

## 🚀 Quick Start

### Prerequisites
- Python 3.11+
- Node.js 18+
- Docker (optional, for containerized deployment)

### Option 1: Docker Compose (Recommended)

```bash
cd dengue-early-warning
docker-compose up --build
```

Access the application at:
- **Frontend Dashboard**: http://localhost:3000
- **Backend API Docs**: http://localhost:8000/docs

### Option 2: Manual Setup

#### Backend
```bash
cd backend
pip install -r requirements.txt
pip install pydantic-settings
python main.py
```

#### Frontend
```bash
cd frontend
npm install
npm run dev
```

## 📖 Usage

### 1. Train a Model
1. Click **"🚀 Train Model"** in the Training Panel
2. Select model type (XGBoost recommended for accuracy)
3. Adjust outbreak threshold percentile (75th is default)
4. Wait for training to complete

### 2. Get Predictions
1. Select a region from the dropdown
2. Choose the date range for analysis
3. Click **"🔮 Get Prediction"**
4. View the risk score, alert level, and timeline chart

### 3. Understand the Prediction
- View the **Explanation Panel** for top contributing factors
- Check **Feature Importance** chart to see which variables matter most
- Review **Alert History** for high-risk periods

## 📡 API Endpoints

| Endpoint | Method | Description |
|----------|--------|-------------|
| `/health` | GET | System health check |
| `/train` | POST | Train a new prediction model |
| `/predict` | POST | Get outbreak risk prediction |
| `/explain` | GET | Get model explanation |

### Example: Train a Model
```bash
curl -X POST http://localhost:8000/train \
  -H "Content-Type: application/json" \
  -d '{"model_type": "xgboost", "outbreak_threshold_percentile": 75}'
```

### Example: Make Prediction
```bash
curl -X POST http://localhost:8000/predict \
  -H "Content-Type: application/json" \
  -d '{
    "region": "San Juan, Puerto Rico",
    "date_start": "2024-01-01",
    "date_end": "2024-03-31"
  }'
```

## 📊 Data Sources

The system supports multiple data formats:

| Dataset | Description | Source |
|---------|-------------|--------|
| **OpenDengue** | Global dengue surveillance data | [OpenDengue](https://github.com/OpenDengue/OpenDengue) |
| **DengAI** | Dengue cases + climate for San Juan & Iquitos | [DrivenData](https://www.drivendata.org/competitions/44/) |
| **Custom CSV** | Any CSV with region, date, cases columns | User-provided |

### Required Columns
- `region` or `city` or `location`
- `date` or `date_start`
- `cases` or `total_cases` or `dengue_total`
- Climate columns (optional): `temp_c`, `rainfall_mm`, `humidity_pct`

## 🛠️ Project Structure

```
dengue-early-warning/
├── backend/
│   ├── data/                # Data processing modules
│   │   ├── schema.py        # Pydantic schemas
│   │   ├── ingestion.py     # Dataset loaders
│   │   ├── preprocessing.py # Data cleaning & features
│   │   └── synthetic.py     # Synthetic data generator
│   ├── ml/                  # Machine learning pipeline
│   │   ├── features.py      # Feature engineering
│   │   ├── labels.py        # Outbreak label generation
│   │   ├── models.py        # XGBoost, RF, LSTM models
│   │   ├── trainer.py       # Training orchestration
│   │   └── explainer.py     # SHAP explanations
│   ├── routes/              # API endpoints
│   │   ├── train.py
│   │   ├── predict.py
│   │   ├── explain.py
│   │   └── health.py
│   ├── config.py            # Application settings
│   ├── main.py              # FastAPI application
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── api/             # API client
│   │   ├── App.jsx          # Main application
│   │   └── index.css        # Design system
│   ├── package.json
│   └── vite.config.js
├── docker-compose.yml
└── README.md
```

## 🧪 ML Pipeline Details

### Feature Engineering
- **Lag features**: Cases and climate from t-1, t-2, t-4 weeks
- **Rolling statistics**: 4-week mean, std, max
- **Interaction features**: Breeding index, heat index
- **Temporal encoding**: Cyclical week/month features

### Model Training
- Time-series cross-validation (5 folds)
- Automatic class imbalance handling
- Metrics: Precision, Recall, F1, ROC-AUC

### Explainability
- SHAP TreeExplainer for feature importance
- Natural language explanation generation
- Top contributing factors identification

## 🔒 Configuration

Environment variables (create `.env` in backend/):

```env
DEBUG=True
HOST=0.0.0.0
PORT=8000
CORS_ORIGINS=["http://localhost:3000"]
DEFAULT_MODEL_TYPE=xgboost
PREDICTION_HORIZON_WEEKS=4
OUTBREAK_THRESHOLD_PERCENTILE=75.0
```

## 📜 License

This project is for educational and research purposes. Please ensure compliance with data source licenses when using real dengue surveillance data.

---

**Built with ❤️ for public health decision-making**

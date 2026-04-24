# ShopPredict Enterprise AI 🛍️🤖

A high-fidelity Enterprise AI Dashboard for predictive e-commerce analytics. This platform leverages Machine Learning to segment users, suggest products via collaborative filtering, and predict purchase probabilities using Gradient Boosting (XGBoost).

![Dashboard Preview](frontend/src/assets/preview.png) *(Placeholder: Replace with actual screenshot)*

## 🚀 Key Features

*   **Behavioral Clustering**: N-dimensional user segmentation via **K-Means** (k=4), visualized through 2D PCA dimensionality reduction.
*   **Intelligent Recommendations**: Collaborative Filtering engine using **Cosine Similarity** to discover untapped purchase potential.
*   **Purchase Predictor**: Real-time conversion probability scores powered by **XGBoost Classifier**, with feature explainability via **SHAP**.
*   **Global KPI Dashboard**: Unified view of Gross Revenue, Average Order Value, and Sales Velocity.
*   **Data Explorer**: High-performance transaction audit layer with multi-dimensional filtering.

## 🛠️ Technology Stack

### Backend (Intelligence Layer)
*   **FastAPI**: High-performance Python web framework.
*   **SQLAlchemy**: Robust ORM for SQLite transaction management.
*   **Scikit-Learn**: Powering K-Means clustering and PCA visualization.
*   **XGBoost & SHAP**: State-of-the-art predictive modeling and explainable AI.
*   **Pandas**: Efficient data manipulation and RFM feature engineering.

### Frontend (Experience Layer)
*   **React (Vite)**: Ultra-fast development and optimized production builds.
*   **Tailwind CSS v4**: The latest high-performance CSS engine with native Vite integration.
*   **Framer Motion**: Smooth, cinematic UI transitions and micro-animations.
*   **Recharts**: Data visualization layer for interactive charts and gauges.
*   **Lucide React**: Modern, consistent iconography.

## 📥 Getting Started

### Prerequisites
*   Python 3.9+
*   Node.js 18+

### 1. Backend Setup
```bash
cd backend
python -m venv venv
./venv/Scripts/activate  # Windows
pip install -r requirements.txt
python seed.py          # Generate synthetic dataset
uvicorn main:app --reload
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

The application will be available at:
👉 **Frontend**: [http://localhost:300](http://localhost:300)
👉 **Backend**: [http://localhost:8000](http://localhost:8000)

## 🎨 UI/UX Philosophy
*   **Premium Dark UI**: Deep slate sidebars for focused navigation.
*   **Glassmorphism**: Soft background blurs and translucent borders for a modern enterprise feel.
*   **Data Primacy**: High-contrast typography ensuring information is always the hero.

## 📜 License
MIT License - Developed by Antigravity AI.

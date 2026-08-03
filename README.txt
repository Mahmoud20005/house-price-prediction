# House Price Prediction - End-to-End ML Web App

## Team Members
* **Mahmoud Ibrahim Mahmoud**
* **Mohamed Hamdy Eissa**
* **Abdelrahman Mohamed Taha**

## Overview
This project is a complete end-to-end Machine Learning product, designed to predict real estate property prices in India based on various listing attributes, featuring a Jupyter Notebook for model training, a FastAPI backend, and a React + TypeScript frontend.

## Tech Stack & Prerequisites
* **Python** (version 3.11+)
* **Node.js & npm** (version 18+)
* **Git**
* **Scikit-Learn, Pandas, NumPy, FastAPI, React, TypeScript, Vite**

## Dataset
* **Source:** [House Price Dataset by Juhi Bhojani on Kaggle](https://www.kaggle.com/datasets/juhibhojani/house-price)[cite: 5]
* **Download Instructions:** Download the dataset manually or via Kaggle CLI, unzip it, and place `house_prices.csv` into the `notebooks/data/` folder[cite: 5]. (Note: The raw CSV file is excluded from this repository due to its large size)[cite: 5].

## Project Structure
* `notebooks/`: Contains `house_price_model.ipynb` for data loading, EDA, cleaning, feature engineering, and model export[cite: 5].
* `backend/`: FastAPI application that serves the trained Random Forest regression model via REST API endpoints (`/health` and `/predict`)[cite: 5].
* `frontend/`: React and Vite web application with client-side validation and a user-friendly form[cite: 5].

## Setup & Run Instructions

### 1. Clone the Repository & Setup Backend
```bash
# Open terminal in your project directory
cd backend

# Install dependencies
pip install -r requirements.txt

# Run FastAPI backend
uvicorn app.main:app --reload
2. Setup & Run Frontend
Bash
# Open a new terminal and navigate to frontend
cd frontend

# Install node modules
npm install

# Create a .env file and set the API base URL
# VITE_API_BASE_URL=http://localhost:8000

# Run the React application
npm run dev
Environment Variables
Frontend (frontend/.env):

Code snippet
VITE_API_BASE_URL=http://localhost:8000
Model Metrics & Evaluation
After comparing multiple regression models (Linear Regression vs. Random Forest Regressor), the Random Forest Regressor was selected as the final model due to its superior performance on non-linear real estate patterns[cite: 5]:

R² Score: ~0.911[cite: 5]

MAE (Mean Absolute Error): ~1,070,377 Rupees[cite: 5]

RMSE: ~4,222,397 Rupees[cite: 5]

API Reference
Example curl request to the /predict endpoint[cite: 5]:

Bash
curl -X 'POST' \
  'http://localhost:8000/predict' \
  -H 'accept: application/json' \
  -H 'Content-Type: application/json' \
  -d '{
  "location_grouped": "thane",
  "carpet_area_sqft": 1000,
  "floor_num": 5,
  "bathroom": 2,
  "balcony": 1,
  "Furnishing": "Semi-Furnished",
  "Transaction": "Resale",
  "Ownership": "Freehold",
  "facing": "East"
}'


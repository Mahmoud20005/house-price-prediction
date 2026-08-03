from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import joblib
from app.schemas.prediction import PredictionRequest, PredictionResponse
from app.services.preprocessing import prepare_features

# متغير عام لحفظ الموديل
ml_models = {}

# تحميل الموديل مرة واحدة عند بدء التشغيل (Lifespan)
@asynccontextmanager
async def lifespan(app: FastAPI):
    ml_models["house_price_model"] = joblib.load("models/house_price.pkl")
    yield
    ml_models.clear()

app = FastAPI(lifespan=lifespan)

# تفعيل الـ CORS للسماح للفرونت إند بالاتصال
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# مسار اختبار الصحة (Health Check)
@app.get("/health")
def health_check():
    return {"status": "ok"}

# مسار التوقع (Prediction)
@app.post("/predict", response_model=PredictionResponse)
def predict(request: PredictionRequest):
    df = prepare_features(request)
    model = ml_models["house_price_model"]
    prediction = model.predict(df)[0]
    return {"predicted_price": float(prediction)}
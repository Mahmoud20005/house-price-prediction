import pandas as pd
from app.schemas.prediction import PredictionRequest

def prepare_features(request: PredictionRequest) -> pd.DataFrame:
    # تحويل الداتا اللي جاية من اليوزر لـ Dictionary
    data = {
        "carpet_area_sqft": [request.carpet_area_sqft],
        "floor_num": [request.floor_num],
        "bathroom": [request.bathroom],
        "balcony": [request.balcony],
        "location_grouped": [request.location_grouped],
        "Furnishing": [request.Furnishing],
        "Transaction": [request.Transaction],
        "Ownership": [request.Ownership],
        "facing": [request.facing]
    }
    
    # تحويلها لـ DataFrame 
    df = pd.DataFrame(data)
    return df
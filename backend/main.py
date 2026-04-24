from fastapi import FastAPI, UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
import pandas as pd
from typing import List
import ml_engine
from sqlalchemy import create_engine
import io

app = FastAPI(title="AI Shopping Behavior Predictor API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/kpis")
def get_kpis():
    return ml_engine.get_kpis()

@app.get("/clusters")
def get_clusters():
    rfm_data, summaries = ml_engine.get_clusters()
    return {"data": rfm_data, "summaries": summaries}

@app.get("/recommend/{user_id}")
def get_recommendations(user_id: int):
    return ml_engine.get_recommendations(user_id)

@app.get("/predict/{user_id}")
def predict_purchase(user_id: int):
    result = ml_engine.predict_purchase(user_id)
    if not result:
        return {"error": "User not found"}
    return result

@app.post("/upload")
async def upload_csv(file: UploadFile = File(...)):
    contents = await file.read()
    df = pd.read_csv(io.BytesIO(contents))
    # For MVP, we just return a preview
    return {
        "filename": file.filename,
        "rows": len(df),
        "columns": list(df.columns),
        "preview": df.head(5).to_dict(orient="records")
    }

@app.get("/transactions")
def list_transactions(category: str = None, cluster: int = None, page: int = 1):
    df = ml_engine.get_data()
    # Mocking cluster join for explorer
    rfm, _ = ml_engine.get_clusters()
    rfm_df = pd.DataFrame(rfm)[['user_id', 'cluster']]
    df = df.merge(rfm_df, on='user_id', how='left')
    
    if category:
        df = df[df['category'] == category]
    if cluster is not None:
        df = df[df['cluster'] == cluster]
        
    total = len(df)
    page_size = 20
    start = (page - 1) * page_size
    end = start + page_size
    
    return {
        "total": total,
        "page": page,
        "data": df.iloc[start:end].to_dict(orient="records")
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)

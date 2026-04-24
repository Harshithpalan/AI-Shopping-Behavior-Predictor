import pandas as pd
import numpy as np
from sqlalchemy import create_engine
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler
from sklearn.decomposition import PCA
from sklearn.metrics.pairwise import cosine_similarity
import xgboost as xgb
import shap

DATABASE_URL = "sqlite:///./shopping.db"
engine = create_engine(DATABASE_URL)

def get_data():
    query = """
    SELECT user_id, product_id, category, price, timestamp, action 
    FROM transactions
    """
    df = pd.read_sql(query, engine)
    df['timestamp'] = pd.to_datetime(df['timestamp'])
    return df

def calculate_rfm(df):
    latest_date = df['timestamp'].max()
    
    # Only consider purchases for RFM monetary, but views for recency/frequency
    rfm = df.groupby('user_id').agg({
        'timestamp': lambda x: (latest_date - x.max()).days,
        'action': 'count',
        'price': lambda x: df.loc[x.index][df.loc[x.index]['action'] == 'purchase']['price'].sum()
    }).reset_index()
    
    rfm.columns = ['user_id', 'recency', 'frequency', 'monetary']
    return rfm

def get_clusters():
    df = get_data()
    rfm = calculate_rfm(df)
    
    # Prep for clustering
    features = rfm[['recency', 'frequency', 'monetary']]
    scaler = StandardScaler()
    scaled_features = scaler.fit_transform(features)
    
    # K-Means
    kmeans = KMeans(n_clusters=4, random_state=42, n_init='auto')
    rfm['cluster'] = kmeans.fit_predict(scaled_features)
    
    # PCA for 2D plot
    pca = PCA(n_components=2)
    pca_coords = pca.fit_transform(scaled_features)
    rfm['pca_x'] = pca_coords[:, 0]
    rfm['pca_y'] = pca_coords[:, 1]
    
    # Cluster summaries
    summaries = rfm.groupby('cluster').agg({
        'recency': 'mean',
        'frequency': 'mean',
        'monetary': 'mean',
        'user_id': 'count'
    }).reset_index()
    
    return rfm.to_dict(orient='records'), summaries.to_dict(orient='records')

def get_recommendations(user_id, top_n=5):
    df = get_data()
    
    # Action weights: view=1, add_to_cart=2, purchase=5
    weights = {'view': 1, 'add_to_cart': 2, 'purchase': 5}
    df['weight'] = df['action'].map(weights)
    
    user_item_matrix = df.pivot_table(
        index='user_id', 
        columns='product_id', 
        values='weight', 
        aggfunc='sum',
        fill_value=0
    )
    
    if user_id not in user_item_matrix.index:
        return []
    
    # Cosine Similarity
    user_sim = cosine_similarity(user_item_matrix)
    user_sim_df = pd.DataFrame(user_sim, index=user_item_matrix.index, columns=user_item_matrix.index)
    
    # Find similar users
    sim_users = user_sim_df[user_id].sort_values(ascending=False)[1:11].index
    
    # Recommend products sim users liked but this user hasn't interacted with much
    user_purchases = user_item_matrix.loc[user_id]
    sim_user_purchases = user_item_matrix.loc[sim_users].mean()
    
    recommendations = sim_user_purchases[user_purchases == 0].sort_values(ascending=False).head(top_n)
    
    # Get product details
    prod_ids = recommendations.index.tolist()
    prods = pd.read_sql(f"SELECT * FROM products WHERE id IN ({','.join(map(str, prod_ids))})", engine)
    
    result = []
    for pid in prod_ids:
        p_info = prods[prods['id'] == pid].iloc[0].to_dict()
        p_info['score'] = float(recommendations[pid])
        result.append(p_info)
        
    return result

def predict_purchase(user_id):
    df = get_data()
    rfm = calculate_rfm(df)
    
    # Build target: Did they purchase in the last 30 days?
    # For synthetic demo, we'll just train a model to predict "is high spender" or similar
    # In reality: train on past 60 days to predict last 30 days.
    
    # Feature engineering
    user_features = rfm.set_index('user_id')
    
    # Add category preferences
    cat_pref = df.pivot_table(index='user_id', columns='category', values='action', aggfunc='count', fill_value=0)
    user_features = user_features.join(cat_pref)
    
    # Label: Monetary > median (synthetic target)
    y = (user_features['monetary'] > user_features['monetary'].median()).astype(int)
    X = user_features.drop(columns=['monetary'])
    
    model = xgb.XGBClassifier(random_state=42)
    model.fit(X, y)
    
    if user_id not in X.index:
        return None
    
    user_row = X.loc[[user_id]]
    prob = model.predict_proba(user_row)[0][1]
    
    # SHAP for explainability
    explainer = shap.TreeExplainer(model)
    shap_values = explainer.shap_values(X)
    
    user_idx = list(X.index).index(user_id)
    # Get top 3 features for this user
    user_shap = pd.Series(shap_values[user_idx], index=X.columns).abs().sort_values(ascending=False).head(3)
    
    importances = []
    for feat, val in user_shap.items():
        importances.append({"feature": feat, "value": float(val)})
        
    return {
        "probability": float(prob),
        "importances": importances,
        "risk_level": "High" if prob > 0.7 else "Medium" if prob > 0.3 else "Low"
    }

def get_kpis():
    df = get_data()
    total_users = df['user_id'].nunique()
    total_revenue = df[df['action'] == 'purchase']['price'].sum()
    avg_order_value = total_revenue / df[df['action'] == 'purchase'].shape[0] if total_revenue > 0 else 0
    
    # Sales Trend
    df['date'] = df['timestamp'].dt.date
    trend = df[df['action'] == 'purchase'].groupby('date')['price'].sum().reset_index()
    trend['date'] = trend['date'].apply(lambda x: x.strftime('%Y-%m-%d'))
    
    return {
        "total_users": int(total_users),
        "total_revenue": float(total_revenue),
        "avg_order_value": float(avg_order_value),
        "sales_trend": trend.to_dict(orient='records')
    }

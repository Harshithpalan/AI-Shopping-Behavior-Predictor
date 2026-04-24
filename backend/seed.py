import random
import pandas as pd
import numpy as np
from datetime import datetime, timedelta
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from models import Base, User, Product, Transaction

DATABASE_URL = "sqlite:///./shopping.db"
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

def seed():
    Base.metadata.drop_all(bind=engine)
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    # Categories
    categories = ["Electronics", "Fashion", "Home & Kitchen", "Books", "Beauty"]
    
    # Products
    products = []
    for i in range(200):
        cat = random.choice(categories)
        price = round(random.uniform(10, 1000), 2)
        p = Product(name=f"Product {i}", category=cat, price=price)
        db.add(p)
        products.append(p)
    db.commit()

    # Users
    users = []
    for i in range(500):
        u = User(username=f"User_{i}")
        db.add(u)
        users.append(u)
    db.commit()

    # Transactions
    # Define some behavior clusters for realism
    # 0: High Spender, 1: Window Shopper, 2: Average, 3: Budget
    user_types = [random.randint(0, 3) for _ in range(500)]
    
    actions = ["view", "add_to_cart", "purchase"]
    
    start_date = datetime.now() - timedelta(days=90)
    
    transactions_list = []
    
    for user_idx, user in enumerate(users):
        u_type = user_types[user_idx]
        
        # Number of interactions based on type
        if u_type == 0: # High Spender
            num_tx = random.randint(30, 60)
            p_weights = [0.4, 0.3, 0.3] # High purchase prob
        elif u_type == 1: # Window Shopper
            num_tx = random.randint(40, 80)
            p_weights = [0.8, 0.15, 0.05] # Low purchase prob
        elif u_type == 2: # Average
            num_tx = random.randint(10, 30)
            p_weights = [0.6, 0.25, 0.15]
        else: # Budget/Inactive
            num_tx = random.randint(5, 15)
            p_weights = [0.7, 0.2, 0.1]

        for _ in range(num_tx):
            prod = random.choice(products)
            action = random.choices(actions, weights=p_weights)[0]
            
            # Timestamp randomization
            days_ago = random.randint(0, 90)
            seconds_ago = random.randint(0, 86400)
            tx_time = datetime.now() - timedelta(days=days_ago, seconds=seconds_ago)
            
            tx = Transaction(
                user_id=user.id,
                product_id=prod.id,
                category=prod.category,
                price=prod.price,
                timestamp=tx_time,
                action=action
            )
            db.add(tx)
    
    db.commit()
    db.close()
    print("Database seeded successfully!")

if __name__ == "__main__":
    seed()

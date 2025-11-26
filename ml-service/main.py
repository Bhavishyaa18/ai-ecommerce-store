from fastapi import FastAPI

app = FastAPI()

# Dummy product recommendations
RECOMMENDATIONS = {
    1: [2, 3],   # If user views product 1, recommend 2 & 3
    2: [1, 3],
    3: [1, 2]
}

@app.get("/recommend")
def recommend(product_id: int):
    return {"recommended": RECOMMENDATIONS.get(product_id, [])}

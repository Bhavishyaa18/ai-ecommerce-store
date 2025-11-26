import React, { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [products, setProducts] = useState([]);
  const [recommendations, setRecommendations] = useState([]);

  useEffect(() => {
    axios.get("/api/products")
      .then((res) => setProducts(res.data))
      .catch((err) => console.error("Error fetching products:", err));
  }, []);

  const fetchRecommendations = (productId) => {
    axios.get(`/api/recommend?productId=${productId}`)
      .then((res) => setRecommendations(res.data))
      .catch((err) => console.error("Error:", err));
  };

  return (
    <div style={{ padding: 20 }}>
      <h1>Products</h1>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ccc",
              borderRadius: 8,
              padding: 10,
              width: 220,
            }}
          >
            <img
              src={product.imageUrl}
              alt={product.title}
              style={{ width: "100%", borderRadius: 4 }}
            />
            <h3>{product.title}</h3>
            <p>{product.description}</p>
            <strong>₹{product.price}</strong>

            <button
              onClick={() => fetchRecommendations(product.id)}
              style={{
                marginTop: 10,
                padding: "6px 12px",
                background: "#007bff",
                color: "white",
                border: "none",
                borderRadius: 4,
                cursor: "pointer",
              }}
            >
              View Recommendations
            </button>
          </div>
        ))}
      </div>

      {recommendations.length > 0 && (
        <div style={{ marginTop: 40 }}>
          <h2>Recommended Products</h2>

          <div style={{ display: "flex", gap: "20px" }}>
            {products
              .filter((p) => recommendations.includes(p.id))
              .map((rec) => (
                <div
                  key={rec.id}
                  style={{
                    border: "1px solid #ccc",
                    padding: 10,
                    borderRadius: 8,
                    width: 220,
                  }}
                >
                  <img
                    src={rec.imageUrl}
                    alt={rec.title}
                    style={{ width: "100%", borderRadius: 4 }}
                  />
                  <h3>{rec.title}</h3>
                  <p>{rec.description}</p>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

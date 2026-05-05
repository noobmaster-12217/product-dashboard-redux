import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProducts,
  setSearch,
  setCategory,
} from "../redux/reducers/productSlice";

const ProductList = () => {
  const dispatch = useDispatch();
  const { loading, products, error, search, category } = useSelector(
    (state) => state.products
  );

  // 🔥 hover state (correct placement)
  const [hoveredId, setHoveredId] = useState(null);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const filteredProducts = products
    .filter((p) =>
      p.title.toLowerCase().includes(search.toLowerCase())
    )
    .filter((p) =>
      category === "all" ? true : p.category === category
    );

  if (loading) return <h2 style={{ textAlign: "center" }}>Loading...</h2>;
  if (error) return <h2>Error: {error}</h2>;

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial",
        backgroundColor: "#f5f7fa",
        minHeight: "100vh",
      }}
    >
      {/* ✅ Clean title (no emoji) */}
      <h1 style={{ textAlign: "center" }}>Product Dashboard</h1>

      {/* Controls */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          justifyContent: "center",
          marginBottom: "20px",
        }}
      >
        <input
          type="text"
          placeholder="Search products..."
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
          style={{
            padding: "8px",
            width: "250px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        />

        <select
          value={category}
          onChange={(e) => dispatch(setCategory(e.target.value))}
          style={{
            padding: "8px",
            borderRadius: "6px",
            border: "1px solid #ccc",
          }}
        >
          <option value="all">All</option>
          <option value="men's clothing">Men</option>
          <option value="women's clothing">Women</option>
          <option value="electronics">Electronics</option>
          <option value="jewelery">Jewelry</option>
        </select>
      </div>

      {/* Empty state */}
      {filteredProducts.length === 0 && (
        <h3 style={{ textAlign: "center" }}>No products found</h3>
      )}

      {/* Product Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {filteredProducts.map((p) => {
          const isHovered = hoveredId === p.id;

          return (
            <div
              key={p.id}
              onMouseEnter={() => setHoveredId(p.id)}
              onMouseLeave={() => setHoveredId(null)}
              style={{
                border: "1px solid #eee",
                borderRadius: "12px",
                padding: "15px",
                backgroundColor: "#fff",
                boxShadow: isHovered
                  ? "0 8px 20px rgba(0,0,0,0.15)"
                  : "0 4px 10px rgba(0,0,0,0.08)",
                transform: isHovered
                  ? "translateY(-5px)"
                  : "translateY(0)",
                transition: "all 0.2s ease",
                cursor: "pointer",
              }}
            >
              {/* Image */}
              <div style={{ textAlign: "center", height: "180px" }}>
                <img
                  src={p.image}
                  alt={p.title}
                  style={{
                    maxHeight: "100%",
                    maxWidth: "100%",
                    objectFit: "contain",
                  }}
                />
              </div>

              {/* Title */}
              <h3 style={{ fontSize: "14px", marginTop: "10px" }}>
                {p.title.substring(0, 50)}...
              </h3>

              {/* Category */}
              <p style={{ color: "#777", fontSize: "12px" }}>
                {p.category}
              </p>

              {/* Price */}
              <h2 style={{ color: "#2c7be5" }}>${p.price}</h2>

              {/* Button */}
              <button
                style={{
                  width: "100%",
                  padding: "8px",
                  border: "none",
                  borderRadius: "6px",
                  backgroundColor: isHovered ? "#1a5edb" : "#2c7be5",
                  color: "#fff",
                  cursor: "pointer",
                }}
              >
                View Product
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ProductList;
import React, { useState } from "react";
import fertilizersData from "../data/fertilizers";
import { BUSINESS_NUMBER, getStockBadgeClass } from "../utils/helpers"; // 💡 గ్ローバル హెల్పర్స్

export default function Fertilizers() {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = ["All", ...new Set(fertilizersData.map((item) => item.category))];

  const filteredFertilizers =
    activeCategory === "All"
      ? fertilizersData
      : fertilizersData.filter((item) => item.category === activeCategory);

  return (
    <div className="container my-5">
      <div className="text-center mb-4">
        <h2 className="fw-bold text-success" style={{ color: "#165A33" }}>
          Soil Nutrition & Fertilizers
        </h2>
      </div>

      {/* Category Buttons */}
      <div className="d-flex flex-wrap justify-content-center gap-2 mb-5">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`btn rounded-pill px-4 py-2 fw-semibold text-capitalize shadow-sm ${
              activeCategory === category ? "btn-success" : "btn-outline-secondary"
            }`}
            style={activeCategory === category ? { backgroundColor: "#165A33", borderColor: "#165A33" } : {}}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Products Grid */}
      <div className="row g-4">
        {filteredFertilizers.map((fertilizer) => (
          <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={fertilizer.id}>
            <div className="card h-100 border border-light-subtle rounded-3 overflow-hidden shadow-sm p-0 transition-card">
              <div className="position-relative w-100" style={{ height: "220px" }}>
                <img
                  src={fertilizer.image}
                  alt={fertilizer.name}
                  className={`w-100 h-100 object-fit-cover ${fertilizer.stock === "Out of Stock" ? "opacity-75" : ""}`}
                />
                <span className={`position-absolute top-0 end-0 m-2 badge px-2 py-1 rounded-2 fw-semibold ${getStockBadgeClass(fertilizer.stock)}`} style={{ fontSize: "0.75rem" }}>
                  {fertilizer.stock}
                </span>
              </div>

              <div className="card-body px-3 pb-3 pt-3 text-start d-flex flex-column justify-content-between">
                <div>
                  <span className="text-uppercase text-muted fw-bold tracking-wider d-block mb-1" style={{ fontSize: "0.75rem" }}>
                    {fertilizer.brand}
                  </span>

                  <h5 className="fw-bold text-dark mb-2 fs-6 text-truncate-2" style={{ opacity: fertilizer.stock === "Out of Stock" ? 0.6 : 1 }}>
                    {fertilizer.name}
                  </h5>

                  <div className="d-flex justify-content-between align-items-center mb-3 bg-light p-2 rounded-2">
                    <span className="text-muted small"><strong>Pack:</strong> {fertilizer.packSize}</span>
                    <span className="fw-bold text-success fs-5">₹{fertilizer.price}</span>
                  </div>
                </div>

                <a
                  href={`https://wa.me/${BUSINESS_NUMBER}?text=Hi, I want to enquire about ${fertilizer.name} (${fertilizer.brand}) which is priced at ₹${fertilizer.price}.`}
                  target="_blank"
                  rel="noreferrer"
                  className={`btn w-100 d-flex align-items-center justify-content-center gap-2 fw-semibold btn-sm py-2 mt-auto ${
                    fertilizer.stock === "Out of Stock" ? "btn-secondary disabled opacity-50" : "btn-outline-success"
                  }`}
                  style={fertilizer.stock !== "Out of Stock" ? { borderColor: "#165A33", color: "#165A33" } : {}}
                >
                  <i className="bi bi-whatsapp"></i>
                  {fertilizer.stock === "Out of Stock" ? "Out of Stock" : "Enquire on WhatsApp"}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredFertilizers.length === 0 && (
        <div className="text-center my-5 py-5">
          <p className="text-muted fs-5">ప్రస్తుతానికి ఈ కేటగిరీలో ఎరువులు అందుబాటులో లేవు.</p>
        </div>
      )}
    </div>
  );
}
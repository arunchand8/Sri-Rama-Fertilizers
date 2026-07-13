import React from "react";
import ps from "../assets/paddy-seeds.webp";
import cs from "../assets/cotton-seed.webp";
import imidacloprid from "../assets/imidacloprid.webp";
import chlorantraniliprole from "../assets/chlorantraniliprole.webp";
import "./Products.css";

const products = [
  {
    id: 1,
    name: "Paddy Seeds",
    brand: "Sri Rama",
    packSize: "5kg",
    category: "Seeds",
    image: ps,
    badgeClass: "bg-success",
  },
  {
    id: 2,
    name: "Cotton Seeds",
    brand: "Rasi",
    packSize: "450g",
    category: "Seeds",
    image: cs,
    badgeClass: "bg-success",
  },
  {
    id: 3,
    name: "Imidacloprid 17.8 SL",
    brand: "Bayer",
    packSize: "1L",
    category: "Pesticides",
    image: imidacloprid,
    badgeClass: "bg-primary",
  },
  {
    id: 4,
    name: "Chlorantraniliprole 18.5 SC",
    brand: "Corteva",
    packSize: "500ml",
    category: "Pesticides",
    image: chlorantraniliprole,
    badgeClass: "bg-primary",
  },
];

export default function Products() {
  const businessNumber = "918106620096";

  return (
    <div className="container my-5">
      <div className="text-center mb-4">
        <h3 className="fw-bold text-success-emphasis">Featured Products</h3>
      </div>

      <div className="row g-4">
        {products.map((product) => (
          <div className="col-12 col-sm-6 col-lg-3" key={product.id}>
            <div className="card h-100 border border-light-subtle rounded-3 overflow-hidden shadow-sm p-0 transition-card">
              
              <div className="card-img-container position-relative w-100">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-100 h-100 card-image" 
                />
              </div>

              <div className="card-body px-3 pb-3 pt-2 text-start d-flex flex-column justify-content-between">
                <div>
                  <div className="mb-2">
                    <span className={`badge ${product.badgeClass} px-2 py-1 rounded-1 text-capitalize small`}>
                      {product.category}
                    </span>
                  </div>

                  <h5 className="fw-bold text-dark mb-1 fs-6 text-truncate-2">
                    {product.name}
                  </h5>
                  
                  <p className="text-muted mb-1 small">
                    <strong>Brand:</strong> {product.brand}
                  </p>
                  <p className="text-muted mb-3 small">
                    <strong>Pack Size:</strong> {product.packSize}
                  </p>
                </div>

                {/* WhatsApp Enquiry Button */}
                <a
                  href={`https://wa.me/${businessNumber}?text=Hi, I am interested in ${product.name} (${product.brand}).`}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-whatsapp w-100 d-flex align-items-center justify-content-center gap-2 fw-semibold text-white btn-sm py-2 mt-auto border-0"
                >
                  <i className="bi bi-whatsapp"></i>
                  Enquire on WhatsApp
                </a>
              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
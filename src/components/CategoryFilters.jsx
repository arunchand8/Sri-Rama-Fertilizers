import React from "react";
import { Link } from "react-router-dom";

export default function CategoryFilters() {
  return (
    <div className="d-flex flex-wrap justify-content-center gap-2 gap-sm-3 mt-5 mb-4 px-2 px-sm-0">
      <Link
        to="/seeds"
        className="btn btn-outline-success px-4 py-2 rounded-pill fw-medium d-flex align-items-center gap-2 category-btn shadow-sm"
      >
        <i className="bi bi-flower1"></i> Seeds
      </Link>

      <Link
        to="/pesticides"
        className="btn btn-outline-success px-4 py-2 rounded-pill fw-medium d-flex align-items-center gap-2 category-btn shadow-sm"
      >
        <i className="bi bi-bug"></i> Pesticides
      </Link>

      <Link
        to="/fertilizers"
        className="btn btn-outline-success px-4 py-2 rounded-pill fw-medium d-flex align-items-center gap-2 category-btn shadow-sm"
      >
        <i className="bi bi-droplet"></i> Fertilizers
      </Link>
    </div>
  );
}
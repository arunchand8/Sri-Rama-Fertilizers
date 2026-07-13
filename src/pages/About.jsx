import React from "react";
import "./About.css";
import b1 from "../assets/about-banner1.webp";
import b2 from "../assets/about-banner2.webp";

// SVG Icon Components (ఆప్టిమైజ్డ్ లైన్-ఆర్ట్)
const QualityIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" stroke="#165A33" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M9 11l2 2 4-4" stroke="#165A33" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const BrandIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="#165A33" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const SupportIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 7a4 4 0 100-8 4 4 0 000 8zm14 14v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" stroke="#165A33" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const YieldIcon = () => (
  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M23 6l-9.5 9.5-5-5L1 18M17 6h6v6" stroke="#165A33" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const MissionIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="12" cy="12" r="10" stroke="#165A33" strokeWidth="2" />
    <circle cx="12" cy="12" r="7" stroke="#165A33" strokeWidth="2" fill="#E8F5E9" />
    <circle cx="12" cy="12" r="3" fill="#165A33" />
    <path d="M12 2V5M12 19V22M2 12H5M19 12H22" stroke="#165A33" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

const VisionIcon = () => (
  <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M1 12S5 4 12 4s11 8 11 8-4 8-11 8S1 12 1 12z" stroke="#A67C00" strokeWidth="2" />
    <circle cx="12" cy="12" r="3" stroke="#A67C00" strokeWidth="2" fill="#FFF8E1" />
    <circle cx="12" cy="12" r="1" fill="#A67C00" />
  </svg>
);

const GreenTickIcon = () => (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mt-1 flex-shrink-0">
    <circle cx="12" cy="12" r="10" fill="#165A33" />
    <path d="M8.5 12.5L10.5 14.5L15.5 9.5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export default function About() {
  return (
    <div className="about-page">
      <section className="hero-section position-relative overflow-hidden d-flex align-items-center">
        {/* 💡 ఫిక్స్: నేరుగా b1 ఇమేజ్ వేరియబుల్ ఉపయోగించాము */}
        <div
          className="hero-bg-image position-absolute inset-0 w-100 h-100 d-none d-lg-block"
          style={{ backgroundImage: `url(${b1})` }}
        ></div>

        <div className="container position-relative z-index-10 py-4">
          <div className="row">
            <div className="col-12 col-lg-7 text-start content-wrapper">
              <h1 className="display-4 fw-bold text-agri-dark-green mb-4 leading-tight">
                Growing Together,<br />
                <span className="text-agri-green">Harvesting Prosperity</span>
              </h1>

              {/* 💡 ఫిక్స్: span ని p ట్యాగ్‌గా మార్చాము (Margin Better Support కోసం) */}
              <p className="lead text-secondary mb-5 hero-description">
                Your trusted partner in agriculture. We provide high-quality
                seeds, pesticides, fertilizers and crop care solutions to help
                farmers grow healthier crops and achieve better yields.
              </p>

              <div className="row g-3 pt-4 text-center text-sm-start">
                <div className="col-6 col-sm-3">
                  <div className="feature-circle mx-auto ms-sm-0 mb-2">
                    <QualityIcon />
                  </div>
                  <p className="small fw-bold text-agri-green text-center text-sm-start mb-0">Quality Products</p>
                </div>

                <div className="col-6 col-sm-3">
                  <div className="feature-circle mx-auto ms-sm-0 mb-2">
                    <BrandIcon />
                  </div>
                  <p className="small fw-bold text-agri-green text-center text-sm-start mb-0">Trusted Brands</p>
                </div>

                <div className="col-6 col-sm-3">
                  <div className="feature-circle mx-auto ms-sm-0 mb-2">
                    <SupportIcon />
                  </div>
                  <p className="small fw-bold text-agri-green text-center text-sm-start mb-0">Farmer Support</p>
                </div>

                <div className="col-6 col-sm-3">
                  <div className="feature-circle mx-auto ms-sm-0 mb-2">
                    <YieldIcon />
                  </div>
                  <p className="small fw-bold text-agri-green text-center text-sm-start mb-0">Better Yield Better Tomorrow</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION & VISION SECTION */}
      <section className="py-5 bg-light-section">
        <div className="container">
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card-mission p-4 rounded-4 d-flex gap-4 h-100 align-items-start">
                <div className="icon-wrapper flex-shrink-0 bg-white rounded-circle shadow-sm border d-flex align-items-center justify-content-center">
                  <MissionIcon />
                </div>
                <div>
                  <h3 className="h4 fw-bold text-agri-green mb-2">Our Mission</h3>
                  <p className="text-muted mb-0">
                    To support farmers with quality agricultural products, honest guidance, and dependable service that help improve crop health and productivity.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card-vision p-4 rounded-4 d-flex gap-4 h-100 align-items-start">
                <div className="icon-wrapper flex-shrink-0 bg-white rounded-circle shadow-sm border d-flex align-items-center justify-content-center">
                  <VisionIcon />
                </div>
                <div>
                  <h3 className="h4 fw-bold text-vision-gold mb-2">Our Vision</h3>
                  <p className="text-muted mb-0">
                    To become a trusted agricultural partner for farmers by making reliable farming products and practical crop-care solutions easily accessible.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US SECTION */}
      <section className="py-5 bg-white">
        <div className="container">
          <div className="row align-items-center g-5">
            <div className="col-lg-6">
              {/* 💡 ఫిక్స్: నేరుగా b2 ఇమేజ్ వేరియబుల్ ఉపయోగించాము */}
              <img
                src={b2}
                alt="Sunset field"
                className="img-fluid rounded-4 shadow-sm w-100 object-fit-cover"
                style={{ height: "300px" }}
                loading="lazy"
              />
            </div>

            <div className="col-lg-6">
              <h2 className="fw-bold text-agri-green display-6 mt-1 mb-4">
                Your Success is Our Priority
              </h2>

              <ul className="list-unstyled">
                {[
                  "Genuine products from trusted and recognized brands",
                  "Wide range of agricultural products under one roof",
                  "Fair pricing and transparent service",
                  "Understanding of local crops and farming needs",
                  "Committed to long-term relationships with farmers",
                ].map((item, index) => (
                  <li key={index} className="d-flex align-items-start gap-3 mb-3 text-muted">
                    <GreenTickIcon />
                    <span className="fs-5 text-dark" style={{ opacity: 0.85 }}>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
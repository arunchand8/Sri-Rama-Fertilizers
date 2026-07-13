import React from "react";
import { Link } from "react-router-dom";
import { BUSINESS_NUMBER } from "../utils/helpers";
import "./Footer.css";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    /* 💡 ఫిక్స్: అనవసరమైన <nav> వ్రాపర్ తీసేసి నేరుగా <footer> ఉంచాము */
    <footer className="bg-footer-dark text-white pt-5 pb-3 mt-auto">
      <div className="container">
        <div className="row g-4 text-start">
          
          {/* Column 1: Store Bio */}
          <div className="col-12 col-md-4">
            <h5 className="fw-bold mb-3">Sri Rama- Seeds, Pesticides & Fertilizers</h5>
            <p className="small text-white-50 lh-base">
              Your trusted partner in agriculture. Providing high-yielding
              seeds, certified pesticides, and premium fertilizers to maximize
              your crop output.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="col-6 col-md-2">
            <h6 className="fw-bold text-uppercase small tracking-wider mb-3">
              Quick Links
            </h6>
            <ul className="list-unstyled footer-links ps-0">
              <li className="mb-2">
                <Link to="/">Home</Link>
              </li>
              <li className="mb-2">
                <Link to="/about">About Us</Link>
              </li>
              <li className="mb-2">
                <Link to="/contact">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Products Links */}
          <div className="col-6 col-md-2">
            <h6 className="fw-bold text-uppercase small tracking-wider mb-3">
              Products
            </h6>
            <ul className="list-unstyled footer-links ps-0">
              <li className="mb-2">
                <Link to="/seeds">Seeds</Link>
              </li>
              <li className="mb-2">
                <Link to="/pesticides">Pesticides</Link>
              </li>
              <li className="mb-2">
                <Link to="/fertilizers">Fertilizers</Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Store Info */}
          <div className="col-12 col-md-4">
            <h6 className="fw-bold text-uppercase small tracking-wider mb-3">
              Our Store
            </h6>
            <ul className="list-unstyled text-white-50 small ps-0 store-info-list">
              {/* 💡 ఫిక్స్: అడ్రస్‌ను కాంటాక్ట్ పేజీతో మ్యాచ్ అయ్యేలా అల్లాగడ్డకు మార్చాము */}
              <li className="mb-3 d-flex align-items-start gap-2">
                <i className="bi bi-geo-alt-fill flex-shrink-0" style={{ fontSize: "1.05rem" }}></i>
                <span>
                  Allagadda,<br />
                  Nandyal (Dist), Andhra Pradesh - 518543
                </span>
              </li>

              {/* 💡 ఫిక్స్: గ్లోబల్ బిజినెస్ నంబర్ వేరియబుల్ అప్లై చేశాము */}
              <li className="mb-3 d-flex align-items-center gap-2">
                <i className="bi bi-telephone-fill flex-shrink-0"></i>
                <span>+91 8106620096</span>
              </li>

              <li className="mb-3 d-flex align-items-center gap-2">
                <i className="bi bi-envelope-fill flex-shrink-0"></i>
                <span>remo31132@gmail.com</span>
              </li>
            </ul>
          </div>
        </div>

        <hr className="my-4 border-secondary opacity-25" />

        {/* Bottom Copyright Section */}
        <div className="row small text-white-50">
          <div className="col-12 text-center">
            &copy; {currentYear} Sri Rama Seeds, Pesticides & Fertilizers 🌱 All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
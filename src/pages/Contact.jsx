import React, { useState } from "react";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import "./Contact.css";

const LocationIcon = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M12 22s-8-4.5-8-11.8A8 8 0 0112 2a8 8 0 018 8.2c0 7.3-8 11.8-8 11.8z"
      stroke="#165A33"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle
      cx="12"
      cy="10"
      r="3"
      stroke="#165A33"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const PhoneIcon = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72 12.84 12.84 0 00.7 2.81 2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45 12.84 12.84 0 002.81.7A2 2 0 0122 16.92z"
      stroke="#165A33"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const WhatsappIcon = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <path
      d="M21 11.5a8.38 8.38 0 01-.9 3.8 8.5 8.5 0 01-7.6 4.7 8.38 8.38 0 01-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 01-.9-3.8 8.5 8.5 0 014.7-7.6 8.38 8.38 0 013.8-.9h.5a8.48 8.48 0 018 8v.5z"
      stroke="#165A33"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const TimeIcon = () => (
  <svg
    width="28"
    height="28"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
  >
    <circle
      cx="12"
      cy="12"
      r="10"
      stroke="#165A33"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M12 6v6l4 2"
      stroke="#165A33"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export default function Contact() {
  const businessNumber = "918106620096";

  const [formData, setFormData] = useState({
    fullName: "",
    phoneNumber: "",
    village: "",
    message: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();

    const whatsappMessage =
      `*New Store Enquiry* 🌾\n\n` +
      `👤 *Name:* ${formData.fullName}\n` +
      `📞 *Phone:* ${formData.phoneNumber}\n` +
      `🏡 *Village:* ${formData.village}\n` +
      `💬 *Message:* ${formData.message}`;

    const whatsappUrl = `https://wa.me/${businessNumber}?text=${encodeURIComponent(whatsappMessage)}`;

    toast.success(
      "🚀 వివరాలు సిద్ధమయ్యాయి! వాట్సాప్‌కి రీడైరెక్ట్ అవుతోంది...",
    );

    setTimeout(() => {
      window.open(whatsappUrl, "_blank");

      // ఫామ్ రీసెట్
      setFormData({
        fullName: "",
        phoneNumber: "",
        village: "",
        message: "",
      });
    }, 1500);
  };

  return (
    <div className="contact-page bg-light-subtle pb-5">
      <ToastContainer position="top-right" autoClose={4000} />

      <section className="container mt-5">
        <div className="row g-5">
          {/* Left Side: Store Info */}
          <div className="col-lg-5">
            <h3 className="fw-bold text-agri-dark-green mb-4">
              Store Information
            </h3>
            <div className="d-flex flex-column gap-3">
              <div className="contact-info-card p-4 rounded-4 bg-white shadow-sm border border-light-subtle d-flex gap-3">
                <div className="icon-box bg-success-subtle rounded-circle d-flex align-items-center justify-content-center flex-shrink-0">
                  <LocationIcon />
                </div>
                <div>
                  <h5 className="fw-bold mb-1">Our Location</h5>
                  <p className="text-muted mb-0">
                    Main Road, Allagadda,
                    <br />
                    Nandyal District,
                    <br />
                    Andhra Pradesh - 518543
                  </p>
                </div>
              </div>

              <div className="contact-info-card p-4 rounded-4 bg-white shadow-sm border border-light-subtle d-flex gap-3">
                <div className="icon-box bg-success-subtle rounded-circle d-flex align-items-center justify-content-center flex-shrink-0">
                  <PhoneIcon />
                </div>
                <div>
                  <h5 className="fw-bold mb-1">Phone Number</h5>
                  <p className="text-muted mb-0">
                    <a
                      href={`tel:+${businessNumber}`}
                      className="text-decoration-none text-muted hover-green"
                    >
                      +91 81066 20096
                    </a>
                  </p>
                </div>
              </div>

              <div className="contact-info-card p-4 rounded-4 bg-white shadow-sm border border-light-subtle d-flex gap-3">
                <div className="icon-box bg-success-subtle rounded-circle d-flex align-items-center justify-content-center flex-shrink-0">
                  <WhatsappIcon />
                </div>
                <div>
                  <h5 className="fw-bold mb-1">WhatsApp Enquiry</h5>
                  <a
                    href={`https://wa.me/${businessNumber}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-decoration-none text-success fw-semibold"
                  >
                    Message us on WhatsApp ➔
                  </a>
                </div>
              </div>

              <div className="contact-info-card p-4 rounded-4 bg-white shadow-sm border border-light-subtle d-flex gap-3">
                <div className="icon-box bg-success-subtle rounded-circle d-flex align-items-center justify-content-center flex-shrink-0">
                  <TimeIcon />
                </div>
                <div>
                  <h5 className="fw-bold mb-1">Working Hours</h5>
                  <p className="text-muted mb-0">
                    Mon - Sat: 8:00 AM - 8:00 PM
                    <br />
                    Sunday: 9:00 AM - 2:00 PM
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="col-lg-7">
            <div className="bg-white p-4 p-md-5 rounded-4 shadow-sm border border-light-subtle h-100">
              <h3 className="fw-bold text-agri-dark-green mb-2">
                Send us a Message
              </h3>
              <form onSubmit={handleFormSubmit}>
                <div className="row g-3">
                  {/* 💡 HTML5 Fix: added required */}
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      className="form-control custom-input"
                      placeholder="Enter your name"
                      required
                    />
                  </div>

                  {/* 💡 HTML5 Fix: added required, 10-digit pattern and native custom title */}
                  <div className="col-md-6">
                    <label className="form-label fw-semibold">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                      className="form-control custom-input"
                      placeholder="Your phone number"
                      pattern="[6-9][0-9]{9}"
                      title="దయచేసి సరైన 10 అంకెల ఫోన్ నంబర్‌ను నమోదు చేయండి (6-9 తో ప్రారంభమవ్వాలి)"
                      required
                    />
                  </div>

                  {/* 💡 HTML5 Fix: added required */}
                  <div className="col-12">
                    <label className="form-label fw-semibold">
                      Village / Location *
                    </label>
                    <input
                      type="text"
                      name="village"
                      value={formData.village}
                      onChange={handleInputChange}
                      className="form-control custom-input"
                      placeholder="Your village name"
                      required
                    />
                  </div>

                  {/* 💡 HTML5 Fix: added required */}
                  <div className="col-12">
                    <label className="form-label fw-semibold">
                      Message / Enquiry *
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      className="form-control custom-input"
                      rows="4"
                      placeholder="How can we help you?"
                      required
                    ></textarea>
                  </div>

                  <div className="col-12 mt-4">
                    <button
                      type="submit"
                      className="btn btn-success w-100 py-3 fw-bold bg-agri-green text-uppercase tracking-wider rounded-3"
                    >
                      Send Message (Via WhatsApp)
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Google Maps Section */}
      <section className="container mt-5 pt-3">
        <div
          className="rounded-4 overflow-hidden shadow-sm border border-light-subtle"
          style={{ height: "400px" }}
        >
          <iframe
            title="Sri Rama Fertilizers Location"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3862.973449339462!2d78.42858567584443!3d15.104443964593414!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bb5c3c04ffaaaa7%3A0xe542aa7ff0175b9f!2sAllagadda%2C%20Andhra%20Pradesh%20518543!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </section>
    </div>
  );
}
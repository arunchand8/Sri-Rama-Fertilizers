import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./Hero.css";
import banner1 from "../assets/HeroImg1.webp";
import banner2 from "../assets/HeroImg2.webp";
import banner3 from "../assets/HeroImg3.webp";

const slides = [
  {
    title: "Premium Quality Seeds for High Yield",
    description: "Empowering farmers with certified, disease-resistant Paddy, Cotton, and Vegetable seeds tailored for Indian soils.",
    buttonText: "Explore Seeds",
    buttonLink: "/seeds",
    bgGradient: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${banner1})`,
  },
  {
    title: "Advanced Crop Protection Solutions",
    description: "Safeguard your hard work. Protect your fields from pests and weeds with our range of certified safe pesticides.",
    buttonText: "View Pesticides",
    buttonLink: "/pesticides",
    bgGradient: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${banner2})`,
  },
  {
    title: "Boost Growth with Premium Fertilizers",
    description: "Give your crops the perfect nutritional balance. Shop chemical, organic, and micro-nutrients for maximum harvest.",
    buttonText: "Check Fertilizers",
    buttonLink: "/fertilizers",
    bgGradient: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${banner3})`,
  },
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [isPaused]);

  return (
    <div 
      className="hero-carousel-wrapper position-relative overflow-hidden w-100"
      onMouseEnter={() => setIsPaused(true)} 
      onMouseLeave={() => setIsPaused(false)}
    >
      {slides.map((slide, index) => (
        <div
          key={index}
          className={`hero-slide d-flex align-items-center justify-content-center text-center text-white position-absolute w-100 h-100 ${
            index === currentSlide ? "active" : ""
          }`}
          style={{
            backgroundImage: slide.bgGradient,
          }}
        >
          <div className="container px-4">
            <div className="row justify-content-center">
              <div className="col-12 col-md-10 col-lg-10">
                <h1 className="display-4 fw-normal mb-3 slide-title">
                  {slide.title}
                </h1>

                <p className="lead mb-4 mx-auto slide-desc text-white-50">
                  {slide.description}
                </p>

                <Link
                  to={slide.buttonLink}
                  className="btn btn-warning btn-lg px-4 py-2 fw-semibold text-dark shadow-sm hover-scale"
                >
                  {slide.buttonText} <i className="bi bi-arrow-right ms-2"></i>
                </Link>
              </div>
            </div>
          </div>
        </div>
      ))}

      <div className="carousel-dots position-absolute start-50 translate-middle-x d-flex gap-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`dot-indicator border-0 rounded-circle ${
              index === currentSlide ? "bg-warning active-dot" : "bg-white opacity-50"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
import React, { useEffect, useState } from "react";
import "./Hero.css";
import Festival from "../Pages/Festival";

function Hero() {
  const [images, setImages] = useState([]);
  const [current, setCurrent] = useState(0);
  const [show, setShow] = useState(false)

  useEffect(() => {
    fetch("https://localhost:7180/api/Images")
      .then((res) => res.json())
      .then((data) => setImages(data));
  }, []);

  // auto-scroll
  useEffect(() => {
    if (images.length === 0) return;
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 2500);
    return () => clearInterval(interval);
  }, [images]);

  // const handleClick = () => {
  //   alert("the button is clicked");
  // };

  return (
    <div className="hero-container">
      {/* ── LEFT: Text ── */}
      <div className="hero-text">
        <h2>
          Discover Nepal's<br /> Rich Heritage
        </h2>
        <p>
          Explore Temples, Festivals, Mountains, and Culture of Nepal in a
          beautiful journey.
        </p>
        <button 
        onClick={() => setShow(true)} 
        className="btn">
          <span>Explore More</span>
        </button>
      </div>

      {/* ── RIGHT: Image Slider ── */}
      <div className="hero-image-box">
        <div
          className="image-track"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {images.map((img) => (
            <img
              key={img.imagesId}
              src={`https://localhost:7180/${img.imageUrl}`}
              alt={img.altText}
            />
          ))}
        </div>

        {/* Dot indicators */}
        {images.length > 1 && (
          <div className="hero-dots">
            {images.map((_, i) => (
              <button
                key={i}
                className={`hero-dot${i === current ? " active" : ""}`}
                onClick={() => setCurrent(i)}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        )}
      </div>
      {
        show &&(
          <div>
            <Festival/>
            </div>
        )
      }
    </div>
  );
}

export default Hero;
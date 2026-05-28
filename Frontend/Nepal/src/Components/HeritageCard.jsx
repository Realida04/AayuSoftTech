import React, { useState, useEffect } from "react";
import "./HeritageCard.css";

function HeritageCard() {
  const [image, setImage] = useState([]);

  useEffect(() => {
    const fetchImage = async () => {
      try {
        const response = await fetch("https://localhost:7180/api/Images");
        const data = await response.json();
        setImage(data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchImage();
  }, []);

  return (
    <div className="heritage-container">
      <div className="heritage-grid">
        {image.map((item) => (
          <div key={item.id}>
            <img
              src={`https://localhost:7180/${item.imageUrl}`}
              alt={item.altText}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default HeritageCard;
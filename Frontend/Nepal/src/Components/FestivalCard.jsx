import React, { useState, useEffect } from "react";
import dustbin from "../Images/dustbin.png";
import "./FestivalCard.css";

function FestivalCard() {
  const [festival, setFestival] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch("https://localhost:7180/api/Pages");
        const data = await response.json();
        setFestival(data);
      } catch (err) {
        console.log(err);
      }
    };
    fetchData();
  }, []);


  const handleClick = async (pageId) => {
    window.confirm("Are you sure you want to delete this festival?");
    try {
   
      const response = await fetch(`https://localhost:7180/api/Pages/${pageId}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete festival");
      }

      alert("Festival deleted successfully!");
      console.log("Festival deleted successfully");

   
      setFestival((prev) => prev.filter((item) => item.pageId !== pageId));

    } catch (err) {
      console.log("Error Deleting Festival", err);
    }
  };

  return (
    <div>
      <div className="festival-container">
        <div className="festival-card">
          {festival.map((item) => (
           
            <div key={item.pageId}>
              <h3>
                {item.title}
                <button
                  type="button"
                  className="delete-button"
                  
                  onClick={() => handleClick(item.pageId)}
                >
                  <img src={dustbin} alt="Delete" />
                </button>
              </h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
      <div></div>
    </div>
  );
}

export default FestivalCard;
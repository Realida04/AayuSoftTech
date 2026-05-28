import React from "react";
import HeritageCard from "../Components/HeritageCard";
import AddImage from "../Components/AddImage";
import "./Heritage.css";

function Heritage() {
  return (
    <div className="heritage-page">

     
      <div className="page-header">
        <h1>Heritage Gallery</h1>
        <p>Explore cultural and historical images of Nepal</p>
      </div>

      
      <section className="gallery-section">
        <HeritageCard />
      </section>

   
      <section className="upload-section">
        <h2>Add New Image</h2>
        <AddImage />
      </section>

    </div>
  );
}

export default Heritage;
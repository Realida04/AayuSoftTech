import AddFestivals from "../Components/AddFestivals";
import FestivalCard from "../Components/FestivalCard";
import { useState } from "react";
import "./Festival.css";

function Festival() {

  const [showForm, setShowForm] = useState(false);

  return (
    <div className="app-container">

      <header className="page-header">
        <h1>Festivals of Nepal</h1>
        <p>Explore cultural celebrations and traditions</p>
      </header>

      <div className="festival-layout">

        <section className="festival-section">

          <span className="section-header">
            <h2>All Festivals</h2>

            <button
              type="button"
              className="add-btn"
              onClick={() => setShowForm(true)}
            >
              Add Festival
            </button>

          </span>

          <FestivalCard />

        </section>

      </div>

      {showForm && (

        <div className="modal-overlay">

          <div className="modal-content">

            <button
              className="close-btn"
              onClick={() => setShowForm(false)}
            >
              ✕
            </button>

            <h2>Add New Festival</h2>

            <AddFestivals />

          </div>

        </div>

      )}

    </div>
  );
}

export default Festival;
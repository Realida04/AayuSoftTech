import React, { useState } from "react";
import "./AddFestival.css";

function AddFestivals() {
  const [festival, setFestival] = useState({
    title: "",
    description: "",
  });

  // ✅ single handler (better practice)
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFestival((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!festival.title || !festival.description) {
      alert("Please fill all fields");
      return;
    }

    try {
      const response = await fetch("https://localhost:7180/api/Pages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(festival),
      });

      if (!response.ok) {
        throw new Error("Failed to add festival");
      }

      alert("Festival added successfully!");

      setFestival({ title: "", description: "" });
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="add-festival-container">
      <form className="festival-form" onSubmit={handleSubmit}>
        <h2>Add Festival</h2>

        <label>Title</label>
        <input
          type="text"
          name="title"
          placeholder="Enter festival name"
          value={festival.title}
          onChange={handleChange}
        />

        <label>Description</label>
        <textarea
          name="description"
          placeholder="Enter festival description"
          value={festival.description}
          onChange={handleChange}
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default AddFestivals;
import React, { useState } from "react";
import "./AddImage.css";
function AddImage() {
  const [addImage, setAddImage] = useState({
    imageUrl: null,
    altText: "",
    pageId:""
  });

  
  const handleImageChange = (e) => {
    const file = e.target.files?.[0];

    setAddImage((prev) => ({
      ...prev,
      imageUrl: file,
    }));
  };


  const handleTextChange = (e) => {
    setAddImage((prev) => ({
      ...prev,
      altText: e.target.value,
    }));
  };


  const handleSubmit = async (e) => {
    e.preventDefault(); 

    if (!addImage.imageUrl || !addImage.altText) {
      alert("Please fill all fields");
      return;
    }

    try {
      const formData = new FormData();
      formData.append("file", addImage.imageUrl);
      formData.append("altText", addImage.altText);
      formData.append("pageId", addImage.pageId);

      const response = await fetch(
        `https://localhost:7180/api/Images/upload?pageId=${addImage.pageId}&altText=${addImage.altText}`,
        {
          method: "POST",
          body: formData, 
        }
      );

      if (!response.ok) {
        throw new Error("Failed to upload image");
      }

      const data = await response.json();
      console.log("Upload success:", data);

      alert("Image uploaded successfully!");

      // reset form
      setAddImage({
        imageUrl: null,
        altText: "",
        pageId: ""
      });
    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  return (
    <div className="add-image-container">

      <form className="add-image-form" onSubmit={handleSubmit}>
        {/* File input */}
        <div>
          <label>Image:</label>
          <input type="file" 
        
          onChange={handleImageChange} />
        </div>

        {/* Text input */}
        <div>
          <label>Alt Text:</label>
          <input
            type="text"
            value={addImage.altText}
            onChange={handleTextChange}
            placeholder="Enter alt text"
          />
        </div>

         <div>
          <label>PageId:</label>
          <input
            type="number"
            value={addImage.pageId}
            onChange={(e) => setAddImage((prev) => ({ ...prev, pageId: e.target.value }))}
            placeholder="Enter page ID"
          />
        </div>

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}

export default AddImage;
import React, { useState } from "react";
import "./contact.css";
import linkedin from "../Images/linkedin .png";
import github from "../Images/github.png"
import mail from "../Images/mail.png"
import insta from "../Images/insta.png"
function Contact() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: ""
    });

    const handleNameChange = (e) => {
        setFormData({
            ...formData,
            name: e.target.value
        });
    };

    const handleEmailChange = (e) => {
        setFormData({
            ...formData,
            email: e.target.value
        });
    };

    const handleMessageChange = (e) => {
        setFormData({
            ...formData,
            message: e.target.value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!formData.name || !formData.email || !formData.message) {
            alert("Please fill in all fields.");
            return;
        }

        if (!emailRegex.test(formData.email)) {
            alert("Please enter a valid email address.");
            return;
        }

        alert("Form submitted successfully!");

        setFormData({
            name: "",
            email: "",
            message: ""
        });
    };

    return (
        <div className="contact-container">
              <h2 className="contact-title">Contact Us</h2>
            <form className="contact-form" onSubmit={handleSubmit}>
              

                <input
                    type="text"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleNameChange}
                />

                <input
                    type="email"
                    placeholder="Your Email"
                    value={formData.email}
                    onChange={handleEmailChange}
                />

                <textarea
                    placeholder="Your Message"
                    value={formData.message}
                    onChange={handleMessageChange}
                ></textarea>

                <button type="submit">Submit</button>
            </form>

            <div className="social-links">
                <h2>Social Links</h2>
               <div className="social-icons-container">
                <div className="social-icons">
                    <a href="https://www.linkedin.com/in/bipanapariyar/" target="_blank" rel="noopener noreferrer">
                        <img src={linkedin} alt="LinkedIn" />
                    </a>
                </div>


                <div className="social-icons">
                    <a href="https://www.github.com/realida04" target="_blank" rel="noopener noreferrer">
                        <img src={github} alt="GitHub" />
                    </a>
                </div>

                <div className="social-icons">
                    <a href="mailto:bipanapariyar04@gmail.com" target="_blank" rel="noopener noreferrer">
                        <img src={mail} alt="mail" />
                    </a>
                </div>
                <div className="social-icons">
                    <a href="https://www.instagram.com/realida00/" target="_blank" rel="noopener noreferrer">
                        <img src={insta} alt="Instagram" />
                    </a>
                </div>
                </div>
            </div>
        </div>
    );
}

export default Contact;
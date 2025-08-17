import React from "react";
import "../App.css";

const Youshouldknow = () => {
  return (
    <section id="youshouldknow">
      <div className="title reveal">
        <h2 className="section-title" data-aos="fade-up" data-aos-duration="1000">
          You Should Know
        </h2>
      </div>
      <div className="ysk-content">
        <div
          className="ysk-text"
          data-aos="fade-up"
          data-aos-duration="1000"
          data-aos-delay="200"
        >
          <h2 class="subtitle">✨ About Seracilry</h2>
          <p>
            Seracilry is my small digital business where I provide creative editing 
            services. From visual enhancements to customized designs, I aim to 
            deliver edits that feel personal, clean, and professional. 
          </p>
          <p>
            I started Seracilry as a passion project, but it’s now grown into 
            something more—a space where creativity and precision meet. Every 
            project is handled with detail and care, ensuring clients get exactly 
            what they imagine (and sometimes even more!). 
          </p>

          {/* 🔗 Tombol Link ke Website */}
          <a 
            href="https://seracilryy.netlify.app/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="ysk-btn"
          >
            Visit Seracilry →
          </a>
        </div>

        <div
          className="ysk-boxes"
          data-aos="zoom-in"
          data-aos-duration="1000"
          data-aos-delay="400"
        >
          <div className="ysk-box">
            <h4>🎨 Creative Edits</h4>
            <p>Offering personalized edits that enhance photos, posters, and IDs with a unique touch.</p>
          </div>
          <div className="ysk-box">
            <h4>⚡ Fast Delivery</h4>
            <p>Quick turnaround without sacrificing quality. Perfect for urgent needs.</p>
          </div>
          <div className="ysk-box">
            <h4>🤝 Client First</h4>
            <p>I value communication and feedback to ensure every project feels just right.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Youshouldknow;
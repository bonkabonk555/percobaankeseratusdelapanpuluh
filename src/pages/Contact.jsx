import React from 'react';
import '../App.css';

const Contact = () => {
    return (
         <section className="contact" id="contact">
            <div className="title reveal">
                <h2 className="section-title" data-aos="fade-up" data-aos-duration="1000">
                    My Social Media
                </h2>
            </div>
            <div className="contact-content">
                <p className="contact-text" data-aos="fade-up" data-aos-duration="1000" data-aos-delay="200">
                    Feel free to reach out or check out my socials below!
                </p>
            </div>
                            <div className="contact-links" data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="400">
                    <a 
                        href="https://instagram.com/habellann" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="contact-btn instagram"
                    >
                        📸 Instagram
                    </a>
                    <a 
                        href="https://open.spotify.com/user/31dzxynpkp4qasj5unjaapwwcfvq" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        className="contact-btn spotify"
                    >
                        🎵 Spotify
                    </a>
                </div>
        </section>
    )
}

export default Contact;
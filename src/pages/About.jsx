import React from 'react';
import Abel from '../assets/abel.jpg';
import '../App.css';

const About = () => {
    const skills = [
        "C#",
        "Java",
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "Vite",
        "Git",
        "Flogowrith",
        "Flutter"
    ];

    return (
        <section className="about" id="about"> {'biar bisa dipecet trs ke halaman ini'}
            <div className="title reveal">
                <h2 className="section-title" data-aos="fade-up" data-aos-duration="1000">About ME</h2>
            </div>
            <div className="content">
                <div className="column col-left reveal">
                    <img src={Abel} alt="Abel" className="Abel" />
                </div>
                <div className="column col-right reveal">
                    <h2 className="content-title" data-aos="fade-left" data-aos-duration="1000" data-aos-delay="200">Hey There! This is Abel</h2>
                    <p className="paragraph-text" data-aos="flip-up" data-aos-duration="1000" data-aos-delay="400">Just call me Abel or Abeng. I am currently a software engineering student at SMK 8 Malang. I could say I am quite passionate about the world of technology, especially in the areas of programming, web development, and digital creativity.</p>
                    <p className="paragraph-text" data-aos="flip-up" data-aos-duration="1000" data-aos-delay="400">I enjoy learning new tools, experimenting with different projects, and continuously challenging myself to improve both my technical and creative skills. Beyond coding, I also like working on designs, editing, and exploring ideas that combine art and technology.</p>
                    <p className="paragraph-text" data-aos="flip-up" data-aos-duration="1000" data-aos-delay="400">For me, being in software engineering is not just about writing code, but also about problem-solving, innovation, and turning ideas into something real and meaningful. I am always open to collaboration, sharing knowledge, and exploring opportunities to grow further in this field.</p>
                    <div className="skills-section">
                        <h3 className="skills-container" data-aos="zoom-in" data-aos-duration="1000" data-aos-delay="500">
                            {skills.map((skill, index) => (
                                <span key={index} className="skill-badge">
                                    {skill}
                                </span>
                            ))}
                        </h3>
                    </div>
                </div>
            </div>
        </section>
    )
}

export default About;
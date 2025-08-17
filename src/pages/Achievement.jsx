import React from 'react';
import Smp from '../assets/smp.jpg';
import Smk from '../assets/smk.jpg';
import '../App.css';

const Achievement = () => {
    return (
    <section className="achievement" id="achievement">
        <div className="achievement-section">
            <h3 className="achievement-title" data-aos="fade-up" data-aos-duration="1000">
                My Achievements
            </h3>
            <div className="achievement-container">
                <div className="achievement-card">
                    <h4>Silver Medal in JHS</h4>
                        <div className="column col-left reveal">
                            <img src={Smp} alt="Smp" className="Smp" />
                        </div>
                </div>
                <div className="achievement-card">
                    <h4>Silver Medal in VHS</h4>
                        <div className="column col-left reveal">
                            <img src={Smk} alt="Smk" className="Smk" />
                        </div>
                </div>
            </div>
        </div>
    </section>
    )
}

export default Achievement;
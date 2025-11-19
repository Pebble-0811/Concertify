import React from 'react';
import Video from '../components/Video';
import concert1 from '../assets/concert1.jpeg';
import concert2 from '../assets/concert2.jpeg';
import concert3 from '../assets/concert3.jpeg';
import concert4 from '../assets/concert4.jpeg';
import concert5 from '../assets/concert5.jpeg';
import concert6 from '../assets/concert6.jpeg';
import concert7 from '../assets/concert7.jpeg';
import concert8 from '../assets/concert8.jpeg';

export default function Concerts() {
  return (
    <section className="concerts-section">
      <h2>All Concerts</h2>

      <div className="concert-cards">
        <div className="concert-card">
          <img src={concert1} alt="Rock Fest" />
          <div className="concert-hover">
            <p>Rock Fest 2025</p>
            <p>Date: 15 Oct 2025</p>
            <p>Time: 7:00 PM</p>
          </div>
        </div>

        <div className="concert-card">
          <img src={concert2} alt="Jazz Night" />
          <div className="concert-hover">
            <p>Jazz Night</p>
            <p>Date: 22 Oct 2025</p>
            <p>Time: 8:00 PM</p>
          </div>
        </div>

        <div className="concert-card">
          <img src={concert3} alt="Classical Evening" />
          <div className="concert-hover">
            <p>Classical Evening</p>
            <p>Date: 29 Oct 2025</p>
            <p>Time: 6:30 PM</p>
          </div>
        </div>

        <div className="concert-card">
          <img src={concert4} alt="Pop Vibes" />
          <div className="concert-hover">
            <p>Pop Vibes</p>
            <p>Date: 12 Nov 2025</p>
            <p>Time: 7:30 PM</p>
          </div>
        </div>

        <div className="concert-card">
          <img src={concert5} alt="Indie Night" />
          <div className="concert-hover">
            <p>Indie Night</p>
            <p>Date: 20 Nov 2025</p>
            <p>Time: 8:15 PM</p>
          </div>
        </div>

        <div className="concert-card">
          <img src={concert6} alt="EDM Bash" />
          <div className="concert-hover">
            <p>EDM Bash</p>
            <p>Date: 05 Dec 2025</p>
            <p>Time: 9:00 PM</p>
          </div>
        </div>

        <div className="concert-card">
          <img src={concert7} alt="Winter Beats" />
          <div className="concert-hover">
            <p>Winter Beats</p>
            <p>Date: To be Decided</p>
          </div>
        </div>

        <div className="concert-card">
          <img src={concert8} alt="New Year Gala" />
          <div className="concert-hover">
            <p>New Year Gala</p>
            <p>Date: To be Decided</p>
          </div>
        </div>
      </div>
      <Video />
    </section>
  );
}

import React from 'react'
import gallery1 from '../assets/gallery1.jpeg'
import gallery2 from '../assets/gallery2.jpeg'
import gallery3 from '../assets/gallery3.jpeg'
import gallery4 from '../assets/gallery4.jpeg'
import gallery5 from '../assets/gallery5.jpeg'
import gallery6 from '../assets/gallery6.jpeg'
export default function TheGallery() {
  return (
  <section className="gallery-section">
  <h2>Concert Gallery - Past Memories</h2>
  <div className="gallery-grid">
    <div className="gallery-item">
      <img src={gallery1} alt="Gallery1" />
      <span className="event-date">12 Jan 2023</span>
    </div>
    <div className="gallery-item">
      <img src={gallery2}  alt="Gallery2"/>
      <span className="event-date">05 Feb 2023</span>
    </div>
    <div className="gallery-item">
      <img src={gallery3}  alt="Gallery3"/>
      <span className="event-date">20 Mar 2023</span>
    </div>
    <div className="gallery-item">
      <img src={gallery4}  alt="Gallery4"/>
      <span className="event-date">15 Apr 2023</span>
    </div>
    <div className="gallery-item">
      <img src={gallery5}  alt="Gallery5"/>
      <span className="event-date">10 May 2023</span>
    </div>
    <div className="gallery-item">
      <img src={gallery6}  alt="Gallery6"/>
      <span className="event-date">01 Jun 2023</span>
    </div>
  </div>
</section>
  )
}

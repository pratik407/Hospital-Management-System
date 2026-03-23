import React, { useEffect } from 'react';
import './Style/NoticeBoard.css'; // Adjust the path as needed

export default function NoticeBoard() {
  useEffect(() => {
    const marqueeText = document.querySelector('.marquee-text');
    marqueeText.style.animationPlayState = 'paused';
    setTimeout(() => {
      marqueeText.style.animationPlayState = 'running';
    }, 500); // Start animation after a short delay
  }, []);

  return (
    <div className="notice-board">
      <h2>
        <div className="marquee-container">
          <span className="marquee-text">Notice Board</span>
        </div>
      </h2>
      <div className="notice-content">
        <ul>
          <li>❇️<b>Notice 1:</b> Hospital will be closed on weekends.</li>
          <li>❇️<b>Notice 2:</b> New visiting hours from 9 AM to 5 PM.</li>
          <li>❇️<b>Notice 3:</b> Annual health check-up camp on 15th.</li>
          {/* Add more notices as needed */}
        </ul>
      </div>
    </div>
  );
}

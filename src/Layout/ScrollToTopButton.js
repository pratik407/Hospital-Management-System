import React, { useEffect, useState } from 'react';
import './ScrollToTopButton.css'; // Ensure this path is correct
import scrollup from '../Assets/scroll-up.png'; // Ensure this path is correct

const ScrollToTopButton = () => {
  const [showButton, setShowButton] = useState(false);
  
  const handleScroll = () => {
    if (window.scrollY > 300) { // Show button when scrolled down 300px
      setShowButton(true);
    } else {
      setShowButton(false);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      className={`scroll-to-top ${showButton ? 'show bounce' : ''}`} // Add 'show' and 'bounce' classes based on state
      onClick={scrollToTop}
    >
      <img
        src={scrollup} // Ensure this path is correct
        alt="Scroll to Top"
        className="scroll-to-top-icon"
      />
    </button>
  );
};

export default ScrollToTopButton;

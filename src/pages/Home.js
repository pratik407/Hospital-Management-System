import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Carousel } from 'react-bootstrap';
import './Style/Home.css'; 
import sliderImage1 from '../Assets/Slider-img-1.webp';
import sliderImage2 from '../Assets/Slider-img-2.webp';
import sliderImage3 from '../Assets/Slider-img-3.webp';
import NoticeBoard from './NoticeBoard';
import Marquee from '../Layout/Marquee';
import ScrollToTopButton from '../Layout/ScrollToTopButton'; // Import the ScrollToTopButton component
import logo from '../Assets/nabjivan1-logo.png'


export default function Home() {
  const navigate = useNavigate();

  useEffect(() => {
    const isAuthenticated = localStorage.getItem('isAuthenticated');
    
    // Redirect to login if not authenticated
    if (!isAuthenticated) {
      navigate('/login');
    }
  }, [navigate]);

  return (
    <div className="wrapper">
      <div className="content">
        {/* Marquee Line */}
        <Marquee />

        {/* Hero Section */}
        <div className="hero-section">
          {/* Overlay content on slider */}
          <div className="hero-content">
          <img 
                    src={logo} 
                    alt="Hospital Logo" 
                    className="hospital-logo"
                    style={{ width: '200px', height: '150px', marginTop: '0px', marginLeft:'0px',marginBottom:'0px' }} // Adjust size as needed
                />
            <h1 className="display-4">Navjeevan Hospital</h1>
            <p className="lead">Your health, our priority. Quality care you can trust.</p>
          </div>

          {/* Image Slider positioned at the bottom left */}
          <div className="image-slider">
            <Carousel controls={true} indicators={false} fade={true} interval={2500}>
              <Carousel.Item>
                <img
                  className="d-block w-100"
                  src={sliderImage1}
                  alt="First slide"
                  style={{ height: '100%', objectFit: 'cover' }}
                />
              </Carousel.Item>
              <Carousel.Item>
                <img
                  className="d-block w-100"
                  src={sliderImage2}
                  alt="Second slide"
                  style={{ height: '100%', objectFit: 'cover' }}
                />
              </Carousel.Item>
              <Carousel.Item>
                <img
                  className="d-block w-100"
                  src={sliderImage3}
                  alt="Third slide"
                  style={{ height: '100%', objectFit: 'cover' }}
                />
              </Carousel.Item>
            </Carousel>
          </div>
        </div>
       
        <center><h1 className="chairman-message"><b>Message from our Chairman</b></h1></center>

        <div className="vertical-container">
          {/* First Part: Image */}
          <div className="vertical-image-container">
            <img
              src="https://stgaccinwbsdevlrs01.blob.core.windows.net/newcorporatewbsite/homepage-details/February2024/mw4evrcLurpN0TMv6hsA.webp?w=640&q=75"
              alt="Chairman's Image"
              className="chairman-image"
            />
          </div>

          {/* Second Part: Content */}
          <div className="vertical-content-container">
            <p>
              At Navjeevan Hospital, we are dedicated to providing the highest quality of healthcare services to our community.
            </p><br />
            <p>
              Our mission is to ensure that every patient receives compassionate and personalized care in a comfortable and safe environment. 
              With a team of highly skilled professionals and state-of-the-art facilities, we are committed to advancing healthcare excellence.
            </p><br />
            <p>
              We believe in the power of collaboration and innovation, and we continuously strive to enhance the patient experience. 
              Thank you for entrusting us with your health and well-being.
            </p>
            <div className="align-left">
              <h3><b>-Dr. Devi Prasad Shetty</b></h3>
              <p>Founder and Chairman</p>
            </div>
          </div>
        </div>
        
        {/* Notice Board */}
        <NoticeBoard />

        {/* Scroll to Top Button */}
        <ScrollToTopButton />
      </div>

      
    </div>
  );
}

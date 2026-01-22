import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Banner({
  image,
  title,
  subtitle,
  buttonOneText,
  buttonOneLink,
  buttonTwoText,
  buttonTwoLink,
  contentPosition = "left", // "left" or "right"
  contentAlignment = "center", // "left", "center", "right"
  textColor = "#ffffff",
  buttonStyle = "outline", // "outline" or "filled"
  overlayOpacity = 0,
  className = ""
}) {
  const navigate = useNavigate();
  const [isHovered, setIsHovered] = useState(false);

  const handleButtonClick = (link) => {
    if (link) {
      navigate(link);
    }
  };

  return (
    <div 
      className={`banner-container ${className}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Background Image */}
      <div className="banner-image-wrapper">
        <img
          src={image}
          alt={title}
          className={`banner-image ${isHovered ? 'zoomed' : ''}`}
        />
        {overlayOpacity > 0 && (
          <div 
            className="banner-overlay" 
            style={{ opacity: overlayOpacity }}
          />
        )}
      </div>

      {/* Content Overlay */}
      <div className={`banner-content position-${contentPosition} align-${contentAlignment}`}>
        <div className="banner-content-inner">
          {title && (
            <h2 
              className="banner-title animate-fade-down" 
              style={{ color: textColor }}
            >
              {title}
            </h2>
          )}
          
          {subtitle && (
            <p 
              className="banner-subtitle animate-fade-down delay-1" 
              style={{ color: textColor } || '#f9f9f9'}
            >
              {subtitle}
            </p>
          )}
          
          <div className="banner-buttons-container animate-fade-up delay-2">
            {buttonOneText && (
              <button
                className={`banner-button ${buttonStyle}`}
                onClick={() => handleButtonClick(buttonOneLink)}
                style={{ 
                  color: textColor,
                  borderColor: buttonStyle === 'outline' ? `${textColor}33` : 'transparent',
                }}
              >
                {buttonOneText}
              </button>
            )}
            
            {buttonTwoText && (
              <button
                className={`banner-button ${buttonStyle}`}
                onClick={() => handleButtonClick(buttonTwoLink)}
                style={{ 
                  color: textColor,
                  borderColor: buttonStyle === 'outline' ? `${textColor}33` : 'transparent',
                }}
              >
                {buttonTwoText}
              </button>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .banner-container {
          position: relative;
          width: 100%;
          overflow: hidden;
          background: #000;
        }

        .banner-image-wrapper {
          position: relative;
          width: 100%;
          padding-bottom: 44.44%; /* Default 16:9 ratio, adjust as needed */
        }

        .banner-image {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.6s ease;
        }

        .banner-image.zoomed {
          transform: scale(1.05);
        }

        .banner-overlay {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0, 0, 0, 0.3);
          pointer-events: none;
        }

        .banner-content {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          padding: 40px;
          z-index: 2;
        }

        .banner-content.position-left {
          justify-content: flex-start;
        }

        .banner-content.position-right {
          justify-content: flex-end;
        }

        .banner-content.position-center {
          justify-content: center;
        }

        .banner-content-inner {
          max-width: 600px;
        }

        .banner-content.align-left .banner-content-inner {
          text-align: left;
        }

        .banner-content.align-center .banner-content-inner {
          text-align: center;
        }

        .banner-content.align-right .banner-content-inner {
          text-align: right;
        }

        .banner-title {
          font-size: 48px;
          font-weight: 500;
          margin: 0 0 15px 0;
          line-height: 1.2;
          letter-spacing: 1px;
        }

        .banner-subtitle {
          font-size: 18px;
          font-weight: 300;
          margin: 0 0 30px 0;
          line-height: 1.5;
          letter-spacing: 1.7px;
          opacity: 0.9;

        }

        .banner-buttons-container {
          display: flex;
          gap: 20px;
          flex-wrap: wrap;
        }

        .banner-button {
          padding: 15px 35px;
          font-size: 16px;
          font-weight: 300;
          letter-spacing: 0.5px;
          border: 2px solid;
          background: transparent;
          cursor: pointer;
          transition: all 0.3s ease;
          text-transform: uppercase;
          min-height: 50px;
        }

        .banner-button.outline:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: rgba(255, 255, 255, 0.6) !important;
        }

        .banner-button.filled {
          background: rgba(255, 255, 255, 0.2);
          border-color: transparent;
        }

        .banner-button.filled:hover {
          background: rgba(255, 255, 255, 0.3);
        }

        /* Animations */
        .animate-fade-down {
          animation: fadeInDown 1s ease;
        }

        .animate-fade-up {
          animation: fadeInUp 1s ease;
        }

        .delay-1 {
          animation-delay: 0.15s;
          opacity: 0;
          animation-fill-mode: forwards;
        }

        .delay-2 {
          animation-delay: 0.3s;
          opacity: 0;
          animation-fill-mode: forwards;
        }

        @keyframes fadeInDown {
          from {
            opacity: 0;
            transform: translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        /* Tablet */
        @media (max-width: 1024px) {
          .banner-content {
            padding: 30px;
          }

          .banner-title {
            font-size: 36px;
          }

          .banner-subtitle {
            font-size: 16px;
          }

          .banner-button {
            padding: 12px 25px;
            min-height: 45px;
          }
        }

        /* Mobile */
        @media (max-width: 768px) {
          .banner-image-wrapper {
            padding-bottom: 100%; /* 1:1 ratio for mobile */
          }

          .banner-content {
            padding: 20px;
          }

          .banner-content.position-left,
          .banner-content.position-right {
            justify-content: center;
          }

          .banner-content-inner {
            text-align: center !important;
          }

          .banner-title {
            font-size: 28px;

          }

          .banner-subtitle {
            font-size: 14px;
            margin-bottom: 20px;
          }

          .banner-buttons-container {
            flex-direction: column;
            gap: 15px;
            width: 100%;
            max-width: 300px;
            margin: 0 auto;
          }

          .banner-button {
            width: 100%;
            padding: 12px 20px;
            font-size: 14px;
            min-height: 40px;
          }
        }

        @media (max-width: 480px) {
          .banner-title {
            font-size: 24px;
          }

          .banner-subtitle {
            font-size: 13px;
            letter-spacing: 1px;
          }
        }
      `}</style>
    </div>
  );
}

export default Banner;
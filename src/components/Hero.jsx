import React, { useEffect, useState, useCallback, useRef } from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaPinterestP,
  FaInstagram,
  FaArrowRight,
} from "react-icons/fa";
import { FaArrowRightLong, FaArrowLeftLong } from "react-icons/fa6";

// Custom hook to fetch sliders
const useSliders = () => {
  const [sliders, setSliders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const API_URL =
    import.meta.env.VITE_API_BASE_URL + import.meta.env.VITE_API_SLIDER_URL;

  useEffect(() => {
    const fetchSliders = async () => {
      try {
        const res = await fetch(API_URL);
        if (!res.ok) throw new Error("Failed to fetch sliders");

        const data = await res.json();

        if (Array.isArray(data)) {
          const processedSliders = data.map((slider) => ({
            id: slider.id,
            mediaType: slider.media_type,
            subtext: slider.subtext || "",
            title: slider.title || "",
            subtitle: slider.subtitle || "",
            imageUrl:
              slider.media_type === "image" ? slider.img || slider.url : null,
            videoUrl:
              slider.media_type === "video"
                ? slider.video_url || slider.url
                : null,
            thumbnail: slider.thumbnail || "",
            cloudinaryId: slider.cloudinary_id || "",
          }));
          setSliders(processedSliders);
        } else {
          setError("Invalid API response");
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchSliders();
  }, [API_URL]);

  return { sliders, loading, error };
};

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [windowWidth, setWindowWidth] = useState(
    typeof window !== "undefined" ? window.innerWidth : 1200,
  );
  const [touchStart, setTouchStart] = useState(0);
  const [touchEnd, setTouchEnd] = useState(0);
  const [showNavButtons, setShowNavButtons] = useState(true);

  const sliderRef = useRef(null);
  const videoRefs = useRef({});
  const minSwipeDistance = 50;

  // Fetch sliders from API
  const { sliders, loading, error } = useSliders();

  const handleResize = useCallback(() => {
    const width = window.innerWidth;
    setWindowWidth(width);
    setShowNavButtons(width > 768);
  }, []);

  useEffect(() => {
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [handleResize]);

  // Control video playback based on active slide
  useEffect(() => {
    Object.keys(videoRefs.current).forEach((key, index) => {
      const video = videoRefs.current[key];
      if (video) {
        if (index === currentSlide && sliders[index]?.mediaType === "video") {
          video
            .play()
            .catch((err) => console.log("Video autoplay prevented:", err));
        } else {
          video.pause();
          video.currentTime = 0;
        }
      }
    });
  }, [currentSlide, sliders]);

  const onTouchStart = (e) => {
    setTouchEnd(0);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd || isTransitioning) return;

    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      nextSlide();
    }

    if (isRightSwipe) {
      prevSlide();
    }
  };

  const nextSlide = useCallback(() => {
    if (!isTransitioning && sliders.length > 0) {
      setIsTransitioning(true);

      setTimeout(() => {
        setCurrentSlide((prev) => (prev + 1) % sliders.length);
        setIsTransitioning(false);
      }, 40);
    }
  }, [isTransitioning, sliders.length]);

  const prevSlide = useCallback(() => {
    if (!isTransitioning && sliders.length > 0) {
      setIsTransitioning(true);

      setTimeout(() => {
        setCurrentSlide((prev) => (prev - 1 + sliders.length) % sliders.length);
        setIsTransitioning(false);
      }, 1200);
    }
  }, [isTransitioning, sliders.length]);

  // Autoplay with different timing for video slides
  useEffect(() => {
    if (sliders.length === 0) return;

    // Use 5 seconds for video slides, 5 seconds for image slides
    const currentSlideData = sliders[currentSlide];
    const intervalTime = currentSlideData?.mediaType === "video" ? 5000 : 5000;

    const autoplay = setInterval(() => {
      nextSlide();
    }, intervalTime);

    return () => clearInterval(autoplay);
  }, [nextSlide, sliders.length, currentSlide, sliders]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "ArrowLeft") prevSlide();
      if (e.key === "ArrowRight") nextSlide();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [prevSlide, nextSlide]);

  // Loading state
  if (loading) {
    return (
      <section
        className="hero"
        style={{
          height: "600px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "18px", color: "#666" }}>
            Loading sliders...
          </div>
        </div>
      </section>
    );
  }

  // Error state
  if (error) {
    return (
      <section
        className="hero"
        style={{
          height: "600px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "18px", color: "#ca1515" }}>
            Error loading sliders: {error}
          </div>
        </div>
      </section>
    );
  }

  // No sliders found
  if (sliders.length === 0) {
    return (
      <section
        className="hero"
        style={{
          height: "600px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ textAlign: "center" }}>
          <div style={{ fontSize: "18px", color: "#666" }}>
            No sliders available
          </div>
        </div>
      </section>
    );
  }

  return (
    <>
      <style>{`
        .hero {
          padding: 0;
          position: relative;
          overflow: hidden;
          width: 100%;
          margin: 0 auto;
          touch-action: pan-y;
        }

        .hero__slider {
          position: relative;
          height: 600px;
          width: 100%;
          cursor: grab;
          user-select: none;
          -webkit-user-select: none;
          -moz-user-select: none;
          -ms-user-select: none;
        }

        .hero__slider:active {
          cursor: grabbing;
        }

        .hero__items {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          width: 100%;
          height: 100%;
          display: flex;
          align-items: center;
          opacity: 0;
          visibility: hidden;
          padding: 0 15px;
          overflow: hidden;
        }

        /* Background layer for images */
        .hero__items.media-image::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          width: 100%;
          height: 100%;
          background-size: cover;
          background-position: center;
          background-repeat: no-repeat;
          transform: translateX(150px) scale(1.1);
          filter: blur(20px);
          transition: transform 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94), 
                      filter 1.5s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          will-change: transform, filter;
        }

        .hero__items.active {
          opacity: 1;
          visibility: visible;
          z-index: 1;
        }

        .hero__items.active.media-image::before {
          transform: translateX(0) scale(1);
          filter: blur(0px);
        }

        /* Video background */
        .hero__video-bg {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          object-fit: cover;
          z-index: 0;
          opacity: 0;
          transform: scale(1.1);
          transition: opacity 1.5s ease-out, transform 1.5s ease-out;
        }

        .hero__items.active .hero__video-bg {
          opacity: 1;
          transform: scale(1);
        }

        /* Dark overlay for better text readability on videos */
        .hero__items.media-video::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.3);
          z-index: 1;
          transition: opacity 0.5s ease;
        }

        .hero__text {
          transform: translateX(200px);
          opacity: 0;
          transition: transform 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) 0.3s, 
                      opacity 1.2s ease-out 0.3s;
          padding-left: 70px;
          max-width: 100%;
          position: relative;
          z-index: 2;
        }

        .hero__items.active .hero__text {
          transform: translateX(0);
          opacity: 1;
        }

        .hero__text h6 {
          color: #111111;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 2px;
          margin-bottom: 15px;
          transform: translateX(120px);
          opacity: 0;
          transition: opacity 0.9s ease-out 0.5s, transform 0.9s ease-out 0.5s;
          font-size: 14px;
        }

        /* White text for video slides */
        .hero__items.media-video .hero__text h6,
        .hero__items.media-video .hero__text h2,
        .hero__items.media-video .hero__text p {
          color: #ffffff;
          text-shadow: 0 2px 4px rgba(0,0,0,0.3);
        }

        .hero__items.active .hero__text h6 {
          opacity: 1;
          transform: translateX(0);
        }

        .hero__text h2 {
          color: #111111;
          font-size: 46px;
          font-weight: 700;
          line-height: 52px;
          margin-bottom: 20px;
          opacity: 0;
          transform: translateX(140px);
          transition: opacity 0.9s ease-out 0.6s, transform 0.9s ease-out 0.6s;
        }

        .hero__items.active .hero__text h2 {
          opacity: 1;
          transform: translateX(0);
        }

        .hero__text p {
          margin-bottom: 35px;
          color: #666;
          line-height: 26px;
          opacity: 0;
          transform: translateX(130px);
          transition: opacity 0.9s ease-out 0.7s, transform 0.9s ease-out 0.7s;
          max-width: 500px;
        }

        .hero__items.active .hero__text p {
          opacity: 1;
          transform: translateX(0);
        }

        .primary-btn {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 14px;
          padding: 12px 30px;
          color: #fff;
          text-transform: uppercase;
          font-weight: 700;
          background: #000;
          letter-spacing: 2px;
          border: 1px solid #111111;
          text-decoration: none;
          opacity: 0;
          transform: translateX(110px);
          transition: opacity 0.9s ease-out 0.8s, 
                      transform 0.9s ease-out 0.8s, 
                      background 0.3s, 
                      color 0.3s, 
                      box-shadow 0.3s;
          cursor: pointer;
          min-width: 140px;
          -webkit-tap-highlight-color: transparent;
        }

        .hero__items.active .primary-btn {
          opacity: 1;
          transform: translateX(0);
        }

        .primary-btn:hover {
          background: transparent;
          color: #111111;
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(0,0,0,0.1);
        }

        .hero__items.media-video .primary-btn {
          background: rgba(255, 255, 255, 0.9);
          color: #111111;
          border-color: #ffffff;
        }

        .hero__items.media-video .primary-btn:hover {
          background: #ffffff;
          color: #111111;
          border-color: #ffffff;
        }

        .primary-btn:active {
          transform: translateY(0);
        }

        .primary-btn span {
          margin-left: 8px;
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }

        .hero__social {
          margin-top: 50px;
          display: flex;
          gap: 24px;
          opacity: 0;
          transform: translateX(100px);
          transition: opacity 0.9s ease-out 0.9s, transform 0.9s ease-out 0.9s;
        }

        .hero__items.active .hero__social {
          opacity: 1;
          transform: translateX(0);
        }

        .hero__social a {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 16px;
          color: #111111;
          transition: all 0.3s;
          text-decoration: none;
          width: 40px;
          height: 40px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.8);
          -webkit-tap-highlight-color: transparent;
        }

        .hero__items.media-video .hero__social a {
          color: #ffffff;
          background: rgba(255, 255, 255, 0.2);
          backdrop-filter: blur(10px);
        }

        .hero__social a:hover {
          color: #ca1515;
          background: rgba(255, 255, 255, 1);
          transform: translateY(-3px);
        }

        .hero__social a:active {
          transform: translateY(0);
        }

        .hero__nav-btn {
          position: absolute;
          top: 50%;
          transform: translateY(-50%);
          font-size: 24px;
          color: #111111;
          background: rgba(255, 255, 255, 0.8);
          font-weight: 300;
          border: none;
          cursor: pointer;
          width: 50px;
          height: 50px;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s;
          opacity: 0.9;
          z-index: 100;
          outline: none;
          border-radius: 50%;
          box-shadow: 0 3px 10px rgba(0,0,0,0.1);
          padding: 0;
          margin: 0;
          -webkit-tap-highlight-color: transparent;
        }

        .hero__nav-btn:hover {
          opacity: 1;
          background: rgba(255, 255, 255, 1);
          transform: translateY(-50%) scale(1.1);
          box-shadow: 0 5px 15px rgba(0,0,0,0.2);
        }

        .hero__nav-btn.prev {
          left: 8px;
        }

        .hero__nav-btn.next {
          right: 30px;
        }

        .hero__nav-btn:disabled {
          opacity: 0.3;
          cursor: not-allowed;
          transform: translateY(-50%) scale(1);
        }

        .slide-indicator {
          position: absolute;
          bottom: 20px;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 8px;
          z-index: 10;
        }

        .slide-indicator-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: rgba(255, 255, 255, 0.5);
          transition: all 0.3s;
          cursor: pointer;
        }

        .slide-indicator-dot.active {
          background: rgba(255, 255, 255, 1);
          transform: scale(1.3);
        }

        @media (min-width: 1200px) {
          .hero__slider {
            height: 700px;
          }
          .hero__text h2 {
            font-size: 56px;
            line-height: 62px;
          }
        }

        @media (max-width: 767px) {
          .hero__slider {
            height: 450px;
          }
          .hero__text {
            padding-left: 30px;
            text-align: center;
          }
          .hero__text h2 {
            font-size: 32px;
            line-height: 38px;
          }
          .hero__nav-btn {
            display: none;
          }
        }

        @media (max-width: 575px) {
          .hero__slider {
            height: 400px;
          }
          .hero__text {
            padding-left: 20px;
            padding-right: 20px;
          }
          .hero__text h6 {
            font-size: 12px;
          }
          .hero__text h2 {
            font-size: 28px;
            line-height: 34px;
          }
          .hero__social {
            margin-top: 25px;
            justify-content: center;
          }
        }
      `}</style>

      <section className="hero">
        <div
          className="hero__slider"
          ref={sliderRef}
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          {sliders.map((slide, index) => (
            <div
              key={slide.id}
              className={`hero__items media-${slide.mediaType} ${index === currentSlide ? "active" : ""}`}
            >
              {/* Render background based on media type */}
              {slide.mediaType === "image" && (
                <style>
                  {`.hero__items.media-image:nth-child(${index + 1})::before { background-image: url(${slide.imageUrl}); }`}
                </style>
              )}

              {slide.mediaType === "video" && slide.videoUrl && (
                <video
                  ref={(el) => (videoRefs.current[index] = el)}
                  className="hero__video-bg"
                  muted
                  loop
                  playsInline
                  preload="metadata"
                  poster={slide.thumbnail}
                >
                  <source src={slide.videoUrl} type="video/mp4" />
                </video>
              )}

              <div>
                <div className="row">
                  <div className="col-xl-8 col-lg-8 col-md-8">
                    <div className="hero__text">
                      {slide.subtext && <h6>{slide.subtext}</h6>}
                      {slide.title && <h2>{slide.title}</h2>}
                      {slide.subtitle && <p>{slide.subtitle}</p>}

                      {slide.mediaType !== "video" && (
                        <>
                          <a href="#" className="primary-btn">
                            Shop now{" "}
                            <span className="arrow_right">
                              <FaArrowRight />
                            </span>
                          </a>
                          <div className="hero__social">
                            <a href="#" aria-label="Facebook">
                              <FaFacebookF />
                            </a>
                            <a href="#" aria-label="Twitter">
                              <FaTwitter />
                            </a>
                            <a href="#" aria-label="Pinterest">
                              <FaPinterestP />
                            </a>
                            <a href="#" aria-label="Instagram">
                              <FaInstagram />
                            </a>
                          </div>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}

          {showNavButtons && sliders.length > 1 && (
            <>
              <button
                className="hero__nav-btn prev"
                onClick={prevSlide}
                disabled={isTransitioning}
                aria-label="Previous slide"
              >
                <FaArrowLeftLong />
              </button>
              <button
                className="hero__nav-btn next"
                onClick={nextSlide}
                disabled={isTransitioning}
                aria-label="Next slide"
              >
                <FaArrowRightLong />
              </button>
            </>
          )}

          {sliders.length > 1 && (
            <div className="slide-indicator">
              {sliders.map((_, index) => (
                <div
                  key={index}
                  className={`slide-indicator-dot ${index === currentSlide ? "active" : ""}`}
                  onClick={() => !isTransitioning && setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default Hero;

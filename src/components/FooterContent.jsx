import { Link } from "react-router-dom";
import { useState } from "react";
import useWebInfo from "../data/useWebInfo";
import LOGO from "../assets/img/logo.png";
import { useTranslation } from "react-i18next";

function FooterContent() {
  const { webInfo } = useWebInfo();
  const { t, i18n } = useTranslation();

  const [activePage, setActivePage] = useState("B2C");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isBangla, setIsBangla] = useState(i18n.language === "bn");

  const menuOptions = ["B2B", "SB2B", "SB2C", "B2C"];

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  // Function to switch languages with toggle effect
  const toggleLanguage = () => {
    const newLang = isBangla ? "en" : "bn";
    i18n.changeLanguage(newLang);
    setIsBangla(!isBangla);

    // Add subtle feedback
    const toggleBtn = document.querySelector(".language-toggle-btn-footer");
    if (toggleBtn) {
      toggleBtn.classList.add("toggle-animate");
      setTimeout(() => {
        toggleBtn.classList.remove("toggle-animate");
      }, 300);
    }
  };

  return (
    <>
      <footer className="pt-3" style={{ borderTop: "3px solid #000" }}>
        <div className="container footer-grid-container">
          <div className="business">
            <div className="logo">
              <Link to="/">
                {webInfo?.logo ? (
                  <img style={{ width: "70px" }} src={LOGO} />
                ) : (
                  <img style={{ width: "120px" }} src={webInfo?.logo} />
                )}
              </Link>
            </div>

            <p>
              <i className="ri-mail-line"></i> <span>{webInfo?.email}</span>
            </p>
            <p>
              <i className="ri-phone-line"></i> <span>{webInfo?.phone}</span>
            </p>
            <p>
              <i className="ri-map-pin-line"></i>{" "}
              <span>{webInfo?.address}</span>
            </p>
            <br />
            <div className="social-links">
              {webInfo?.fb_link && (
                <a
                  href={webInfo?.fb_link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="ri-facebook-circle-fill"></i>
                </a>
              )}
              {webInfo?.insta_link && (
                <a
                  href={webInfo?.insta_link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="ri-instagram-line"></i>
                </a>
              )}
              {webInfo?.yt_link && (
                <a
                  href={webInfo?.yt_link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="ri-youtube-line"></i>
                </a>
              )}
              {webInfo?.twitter_link && (
                <a
                  href={webInfo?.twitter_link}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <i className="ri-twitter-x-line"></i>
                </a>
              )}
            </div>
            <br />
          </div>

          <div className="about">
            <h6>{t("about", "About")}</h6>
            <br />
            <p>
              <Link to="/about-us">{t("About Us", "About Us")}</Link>
            </p>
            <p>
              <Link to="/contact-us">{t("Contact Us", "Contact Us")}</Link>
            </p>
            <p>
              <Link to="/faq">{t("FAQ", "FAQ")}</Link>
            </p>
          </div>

          <div className="help">
            <h6>{t("help & guide", "Help & Guide")}</h6>
            <br />
            <p>
              <Link to="/wishlist">{t("Wishlist", "Wishlist")}</Link>
            </p>
            <p>
              <Link to="/order-tracking">
                {t("Order Tracking", "Order Tracking")}
              </Link>
            </p>
            <p>
              <Link to="/terms-and-conditions">
                {t("Terms & Conditions", "Terms & Conditions")}
              </Link>
            </p>
            <p>
              <Link to="/privacy-and-policy">
                {t("Privacy & Policy", "Privacy & Policy")}
              </Link>
            </p>
            <p>
              <Link to="/shipping-and-delivery">
                {t("Shipping & Delivery", "Shipping & Delivery")}
              </Link>
            </p>
          </div>

          <div className="newsletter">
            <h6>{t("newsletter", "Newsletter")}</h6>
            <br />
            <p>
              {t(
                "Don't miss out thousands of great deals & promotions.",
                "Don't miss out thousands of great deals & promotions."
              )}
            </p>
            <br />
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <input
                  type="email"
                  className="form-control"
                  placeholder={t("Enter email", "Enter email")}
                />
                <br />
                <button
                  style={{
                    color: "#fff",
                    background: "#ce4420",
                    border: "none",
                  }}
                  type="submit"
                  className="btn"
                >
                  {t("Subscribe", "Subscribe")}
                </button>
                <br />
                <br />
                <br />
                <p className="copyright">
                  © 2025 <a style={{ color: "#ce4420" }}>{webInfo?.name}</a>.{" "}
                  {t("All rights reserved.", "All rights reserved.")}
                </p>
              </div>
            </form>
          </div>
        </div>

        <div className="container mb-4 ssl-img">
          <div className="row">
            <div className="col-12">
              <img
                className="img-fluid"
                src="https://securepay.sslcommerz.com/public/image/SSLCommerz-Pay-With-logo-All-Size-01.png"
                alt=""
              />
            </div>
          </div>
        </div>
      </footer>

      <div className="nav-page">
        <div className="container text-center py-3">
          <p className="copyright" style={{ color: "#fff" }}>
            © 2025 <a style={{ color: "#ce4420" }}>{webInfo?.name}</a>.{" "}
            {t("All rights reserved.", "All rights reserved.")}
          </p>
        </div>
      </div>

      {/* Floating Call/Chat Icons */}
      <div className="floating-icons d-none">
        {webInfo?.wp_api_num && (
          <a
            href={`https://wa.me/${webInfo.wp_api_num}`}
            target="_blank"
            rel="noopener noreferrer"
            className="floating-btn whatsapp"
          >
            <i className="ri-whatsapp-line"></i>
          </a>
        )}

        {webInfo?.messenger_username && (
          <a
            href={`https://m.me/${webInfo.messenger_username}`}
            target="_blank"
            rel="noopener noreferrer"
            className="floating-btn messenger"
          >
            <i className="ri-messenger-line"></i>
          </a>
        )}

        {webInfo?.wp_api_num && (
          <a
            href={`tel:${webInfo.wp_api_num}`}
            className="floating-btn call-icon"
          >
            <i className="ri-phone-line"></i>
          </a>
        )}
      </div>

      {/* Language Toggle Button - Above Middle Toggle Menu */}
      <div className="language-toggle-wrapper-footer d-none">
        <button
          className="language-toggle-btn-footer"
          onClick={toggleLanguage}
          aria-label={isBangla ? "Switch to English" : "বাংলায় পরিবর্তন করুন"}
        >
          <div className="language-toggle-inner-footer">
            <div className="language-text-footer">
              {isBangla ? "ENG" : "বাংলা"}
            </div>
            <div className="language-icon-footer">
              {isBangla ? (
                <i className="ri-global-line"></i>
              ) : (
                <i className="ri-translate-2"></i>
              )}
            </div>
          </div>
          <div className="language-toggle-slider-footer">
            <div className="toggle-indicator-footer"></div>
          </div>
        </button>
      </div>

      {/* Vertical Middle Toggle Menu */}
      <div className="middle-floating d-none">
        <div
          className="toggle-menu-btn"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <i className={`ri-store-2-line ${isMenuOpen ? "rotate" : ""}`}></i>
        </div>

        <div className={`options-box ${isMenuOpen ? "show" : ""}`}>
          {menuOptions.map((option) => (
            <div
              key={option}
              className={`option-item ${activePage === option ? "active" : ""}`}
              onClick={() => setActivePage(option)}
            >
              {option}
            </div>
          ))}
        </div>
      </div>

      {/* Styles */}
      <style>
  {`
  /* Language Toggle Styles for Footer */
.language-toggle-wrapper-footer {
    position: fixed;
    right: 0;
    top: 45%;
    transform: translateY(-50%);
    z-index: 999998;
    transition: all 0.3s ease;
}

.language-toggle-btn-footer {
    background: linear-gradient(135deg, #1a1a1a, #000000);
    border: none;
    border-radius: 8px 0 0 8px;
    padding: 8px 10px;
    cursor: pointer;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.5);
    position: relative;
    overflow: hidden;
    transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
    width: 48px;
    height: 70px;
    display: flex;
    align-items: center;
    justify-content: center;
}

.language-toggle-btn-footer:hover {
    background: linear-gradient(135deg, #2a2a2a, #0a0a0a);
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.6);
}

.language-toggle-btn-footer:active {
    transform: translateX(-1px) scale(0.98);
}

.language-toggle-btn-footer.toggle-animate {
    animation: toggleBounceFooter 0.3s ease;
}

@keyframes toggleBounceFooter {
    0% { transform: translateX(0) scale(1); }
    50% { transform: translateX(-3px) scale(1.1); }
    100% { transform: translateX(0) scale(1); }
}

.language-toggle-inner-footer {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 4px;
    position: relative;
    z-index: 2;
    width: 100%;
    height: 100%;
}

.language-text-footer {
    font-weight: 700;
    font-size: 14px;
    color: white;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    transition: all 0.3s ease;
    text-shadow: 0 1px 3px rgba(0, 0, 0, 0.3);
    line-height: 1;
    text-align: center;
}

.language-icon-footer {
    font-size: 18px;
    color: white;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
    line-height: 1;
    margin-top: 2px;
}

.language-toggle-slider-footer {
    position: absolute;
    top: 4px;
    right: 4px;
    bottom: 4px;
    left: 4px;
    background: rgba(255, 255, 255, 0.05);
    border-radius: 4px;
    overflow: hidden;
    z-index: 1;
}

.toggle-indicator-footer {
    position: absolute;
    width: 100%;
    height: 50%;
    background: rgba(255, 255, 255, 0.15);
    border-radius: 4px;
    transition: all 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55);
}

/* Hover effects for footer toggle */
.language-toggle-btn-footer:hover .language-text-footer {
    letter-spacing: 1px;
    transform: translateY(-1px);
}

.language-toggle-btn-footer:hover .language-icon-footer {
    transform: rotate(15deg) translateY(-1px);
}

.language-toggle-btn-footer:hover .toggle-indicator-footer {
    background: rgba(255, 255, 255, 0.2);
}

/* Active state animation */
.language-toggle-btn-footer:active .language-text-footer {
    transform: translateY(0);
}

.language-toggle-btn-footer:active .language-icon-footer {
    transform: rotate(0) translateY(0);
}

/* Middle Floating Menu Styles */
.middle-floating {
    position: fixed;
    right: 0;
    top: 55%;
    transform: translateY(-50%);
    z-index: 999999;
}

.toggle-menu-btn {
    width: 48px;
    height: 48px;
    background: #ce4420;
    color: #fff;
    border-radius: 8px 0 0 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: .3s;
}

.toggle-menu-btn i {
    font-size: 24px;
    transition: .3s;
}

.toggle-menu-btn:hover { 
    opacity: .85; 
}

.rotate { 
    transform: rotate(180deg); 
}

.options-box {
    background: #fff;
    position: absolute;
    right: 50px;
    top: 50%;
    transform: translateY(-50%);
    width: 130px;
    padding: 8px 0;
    border-radius: 6px;
    box-shadow: 0 4px 12px rgba(0,0,0,.15);
    display: none;
}

.options-box.show { 
    display: block; 
}

.option-item {
    padding: 10px;
    text-align: center;
    font-size: 14px;
    cursor: pointer;
    color: #333;
    transition: .2s;
    border-bottom: 1px solid #eee;
}

.option-item:last-child { 
    border-bottom: none; 
}

.option-item:hover { 
    background: #f4f4f4; 
}

.option-item.active {
    background: #ce4420;
    color: #fff;
    font-weight: 600;
}

/* Floating Icons Styles */
.floating-icons {
    position: fixed;
    right: 12px;
    bottom: 25px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    z-index: 9999;
}

.floating-btn {
    width: 45px;
    height: 45px;
    border-radius: 50%;
    color: #fff;
    font-size: 22px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-decoration: none;
    box-shadow: 0 4px 10px rgba(0,0,0,0.3);
    transition: 0.3s;
}

.whatsapp { 
    background: #25D366; 
}

.messenger { 
    background: #0084FF; 
}

.call-icon { 
    background: #e6310b; 
}

.floating-btn:hover { 
    transform: scale(1.1); 
}

/* Responsive Styles */
/* Large Desktop - 1440px and above */
@media only screen and (min-width: 1440px) {
    .language-toggle-wrapper-footer {
        top: 45%;
    }
    
    .middle-floating {
        top: 55%;
    }
}

/* Desktop - 1150px to 1439px */
@media only screen and (max-width: 1439px) and (min-width: 1150px) {
    .language-toggle-wrapper-footer {
        top: 44%;
    }
    
    .middle-floating {
        top: 54%;
    }
}

/* Tablet and Small Desktop - 769px to 1150px */
@media only screen and (max-width: 1150px) {
    .language-toggle-wrapper-footer {
        top: 38%;
    }
    
    .language-toggle-btn-footer {
        height: 65px;
        width: 48px;
        padding: 6px 8px;
    }
    
    .language-text-footer {
        font-size: 13px;
    }
    
    .language-icon-footer {
        font-size: 17px;
    }
    
    .middle-floating {
        top: 50%;
    }
    
    .floating-icons {
        bottom: 100px;
    }
}

/* Tablet - 768px to 1024px */
@media only screen and (max-width: 1024px) and (min-width: 768px) {
    .language-toggle-wrapper-footer {
        top: 36%;
    }
    
    .language-toggle-btn-footer {
        height: 60px;
        width: 48px;
        padding: 6px 8px;
    }
    
    .language-text-footer {
        font-size: 12px;
    }
    
    .language-icon-footer {
        font-size: 16px;
    }
    
    .middle-floating {
        top: 48%;
    }
}

/* Mobile Landscape and Small Tablet - 481px to 768px */
@media only screen and (max-width: 768px) and (min-width: 481px) {
    .language-toggle-wrapper-footer {
        top: 35%;
    }
    
    .language-toggle-btn-footer {
        height: 58px;
        width: 46px;
        padding: 5px 8px;
    }
    
    .language-text-footer {
        font-size: 11px;
    }
    
    .language-icon-footer {
        font-size: 15px;
    }
    
    .middle-floating {
        top: 47%;
    }
    
    .toggle-menu-btn {
        width: 46px;
        height: 46px;
    }
}

/* Mobile Portrait - 320px to 480px */
@media only screen and (max-width: 480px) {
    .language-toggle-wrapper-footer {
        top: 34%;
    }
    
    .language-toggle-btn-footer {
        height: 55px;
        width: 44px;
        padding: 5px 7px;
    }
    
    .language-text-footer {
        font-size: 10px;
    }
    
    .language-icon-footer {
        font-size: 14px;
    }
    
    .middle-floating {
        top: 46%;
    }
    
    .toggle-menu-btn {
        width: 44px;
        height: 44px;
    }
    
    .toggle-menu-btn i {
        font-size: 22px;
    }
    
    .floating-icons {
        right: 10px;
        bottom: 95px;
    }
    
    .floating-btn {
        width: 42px;
        height: 42px;
        font-size: 20px;
    }
}

/* Extra Small Mobile - 320px and below */
@media only screen and (max-width: 320px) {
    .language-toggle-wrapper-footer {
        top: 33%;
    }
    
    .language-toggle-btn-footer {
        height: 52px;
        width: 42px;
        padding: 4px 6px;
    }
    
    .language-text-footer {
        font-size: 9px;
    }
    
    .language-icon-footer {
        font-size: 13px;
    }
    
    .middle-floating {
        top: 45%;
    }
    
    .toggle-menu-btn {
        width: 42px;
        height: 42px;
    }
    
    .toggle-menu-btn i {
        font-size: 20px;
    }
    
    .options-box {
        width: 120px;
        right: 44px;
    }
    
    .floating-icons {
        right: 8px;
        bottom: 90px;
        gap: 8px;
    }
    
    .floating-btn {
        width: 40px;
        height: 40px;
        font-size: 18px;
    }
}

/* iPhone SE and similar small devices */
@media only screen and (max-width: 375px) and (max-height: 667px) {
    .language-toggle-wrapper-footer {
        top: 33.5%;
    }
    
    .middle-floating {
        top: 45.5%;
    }
}

/* iPhone 12 Pro and similar */
@media only screen and (max-width: 390px) and (max-height: 844px) {
    .language-toggle-wrapper-footer {
        top: 34%;
    }
    
    .middle-floating {
        top: 46%;
    }
}

/* Landscape orientation adjustments */
@media only screen and (max-height: 500px) and (orientation: landscape) {
    .language-toggle-wrapper-footer {
        top: 30%;
        height: auto;
    }
    
    .language-toggle-btn-footer {
        height: 50px;
        width: 40px;
    }
    
    .middle-floating {
        top: 42%;
    }
    
    .toggle-menu-btn {
        width: 40px;
        height: 40px;
    }
    
    .floating-icons {
        bottom: 15px;
        gap: 6px;
    }
    
    .floating-btn {
        width: 38px;
        height: 38px;
        font-size: 18px;
    }
}
  `}
      </style>

      <style>{`
                @media only screen and (max-width: 1150px) {
                    .footer-grid-container { margin-bottom: 0 }
                    .ssl-img { padding-bottom: 50px }
                    .floating-icons {
                        bottom: 100px;
                    }
                }
            `}</style>
    </>
  );
}

export default FooterContent;

import { Link } from 'react-router-dom';
import { useState } from 'react';
import useWebInfo from "../data/useWebInfo";
import LOGO from '../assets/img/logo.png';

function FooterContent() {
    const { webInfo } = useWebInfo();

    const [activePage, setActivePage] = useState("B2C");
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const menuOptions = ["B2B", "SB2B", "SB2C", "B2C"];

    const handleSubmit = (e) => {
        e.preventDefault();
    };

    return (
        <>
            <footer className="pt-3" style={{ borderTop: '3px solid #000' }}>
                <div className="container footer-grid-container">
                    <div className="business">
                        <div className="logo">
                            <Link to="/">
                                {webInfo?.logo ? <img style={{ width: '70px' }} src={LOGO} /> : <img style={{ width: '120px' }} src={webInfo?.logo} />}
                            </Link>
                        </div>

                        <p><i className="ri-mail-line"></i> <span>{webInfo?.email}</span></p>
                        <p><i className="ri-phone-line"></i> <span>{webInfo?.phone}</span></p>
                        <p><i className="ri-map-pin-line"></i> <span>{webInfo?.address}</span></p>
                        <br />
                        <div className="social-links">
                            {webInfo?.fb_link && <a href={webInfo?.fb_link} target="_blank" rel="noopener noreferrer"><i className="ri-facebook-circle-fill"></i></a>}
                            {webInfo?.insta_link && <a href={webInfo?.insta_link} target="_blank" rel="noopener noreferrer"><i className="ri-instagram-line"></i></a>}
                            {webInfo?.yt_link && <a href={webInfo?.yt_link} target="_blank" rel="noopener noreferrer"><i className="ri-youtube-line"></i></a>}
                            {webInfo?.twitter_link && <a href={webInfo?.twitter_link} target="_blank" rel="noopener noreferrer"><i className="ri-twitter-x-line"></i></a>}
                        </div>
                        <br />
                    </div>

                    <div className="about">
                        <h6>about</h6>
                        <br />
                        <p><Link to="/about-us">About Us</Link></p>
                        <p><Link to="/contact-us">Contact Us</Link></p>
                        <p><Link to="/faq">FAQ</Link></p>
                    </div>

                    <div className="help">
                        <h6>help & guide</h6>
                        <br />
                        <p><Link to="/wishlist">Wishlist</Link></p>
                        <p><Link to="/order-tracking">Order Tracking</Link></p>
                        <p><Link to="/terms-and-conditions">Terms & Conditions</Link></p>
                        <p><Link to="/privacy-and-policy">Privacy & Policy</Link></p>
                        <p><Link to="/shipping-and-delivery">Shipping & Delivery</Link></p>
                    </div>

                    <div className="newsletter">
                        <h6>newsletter</h6>
                        <br />
                        <p>Don't miss out thousands of great deals &amp; promotions.</p>
                        <br />
                        <form onSubmit={handleSubmit}>
                            <div className="form-group">
                                <input type="email" className="form-control" placeholder="Enter email" />
                                <br />
                                <button style={{ color: '#fff', background: '#ce4420', border: 'none' }} type="submit" className="btn">Subscribe</button>
                                <br /><br /><br />
                                <p className="copyright">
                                    © 2025 <a style={{ color: '#ce4420' }}>{webInfo?.name}</a>. All rights reserved.
                                </p>
                            </div>
                        </form>
                    </div>
                </div>

                <div className="container mb-4 ssl-img">
                    <div className="row">
                        <div className="col-12">
                            <img className="img-fluid" src="https://securepay.sslcommerz.com/public/image/SSLCommerz-Pay-With-logo-All-Size-01.png" alt="" />
                        </div>
                    </div>
                </div>
            </footer>

            <div className="nav-page">
                <div className="container text-center py-3">
                    <p className="copyright" style={{ color: '#fff' }}>
                        © 2025 <a style={{ color: '#ce4420' }}>{webInfo?.name}</a>. All rights reserved.
                    </p>
                </div>
            </div>

            {/* Floating Call/Chat Icons */}
            <div className="floating-icons">
                {webInfo?.wp_api_num && (
                    <a href={`https://wa.me/${webInfo.wp_api_num}`} target="_blank" rel="noopener noreferrer" className="floating-btn whatsapp">
                        <i className="ri-whatsapp-line"></i>
                    </a>
                )}

                {webInfo?.messenger_username && (
                    <a href={`https://m.me/${webInfo.messenger_username}`} target="_blank" rel="noopener noreferrer" className="floating-btn messenger">
                        <i className="ri-messenger-line"></i>
                    </a>
                )}

                {webInfo?.wp_api_num && (
                    <a href={`tel:${webInfo.wp_api_num}`} className="floating-btn call-icon">
                        <i className="ri-phone-line"></i>
                    </a>
                )}
            </div>

            {/* Vertical Middle Toggle Menu */}
            <div className="middle-floating">
                <div className="toggle-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    <i className={`ri-store-2-line ${isMenuOpen ? "rotate" : ""}`}></i>
                </div>

                <div className={`options-box ${isMenuOpen ? "show" : ""}`}>
                    {menuOptions.map(option => (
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
            .whatsapp { background: #25D366; }
            .messenger { background: #0084FF; }
            .call-icon { background: #e6310b; }
            .floating-btn:hover { transform: scale(1.1); }

            .middle-floating {
                position: fixed;
                right: 0;
                top: 50%;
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
            .toggle-menu-btn:hover { opacity: .85; }
            .rotate { transform: rotate(180deg); }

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
            .options-box.show { display: block; }

            .option-item {
                padding: 10px;
                text-align: center;
                font-size: 14px;
                cursor: pointer;
                color: #333;
                transition: .2s;
                border-bottom: 1px solid #eee;
            }
            .option-item:last-child { border-bottom: none; }
            .option-item:hover { background: #f4f4f4; }
            .option-item.active {
                background: #ce4420;
                color: #fff;
                font-weight: 600;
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

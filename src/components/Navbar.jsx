import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from "../CartContext";
import { useWishlist } from "../WishlistContext";
import useWebInfo from "../data/useWebInfo";
import LOGO from '../assets/img/logo.png';


// Products
import useProducts from '../data/useProducts';

// Categories
import useCategories from "../data/useCategories";

function Navbar() {
    
    const navigate = useNavigate();

    const { webInfo } = useWebInfo();

    const { products } = useProducts();
    const { categories } = useCategories();

    const { cartCount } = useCart();
    const { wishlistCount } = useWishlist();

    // Search Suggestions
    const [searchTerm, setSearchTerm] = useState("");
    const [suggestions, setSuggestions] = useState([]);

    const handleSearchChange = (e) => {
        const value = e.target.value;
        setSearchTerm(value);

        if (value.length > 0) {
            const filtered = products.filter((p) =>
                p.title.toLowerCase().includes(value.toLowerCase())
            );
            setSuggestions(filtered);
        } else {
            setSuggestions([]);
        }

    };
    // END


    // Handle search button click / form submit
    const handleSearchSubmit = (e) => {
        e.preventDefault(); // prevent page reload
        if (searchTerm.trim() !== "") {
            navigate(`/search-results?query=${encodeURIComponent(searchTerm)}`);
            setSuggestions([]); // clear suggestions after search
        }
    };
    

    /* MENU BUTTON */
    const openMenuBtn = () => {
        const pages = document.getElementById('pages');
        pages.style.left = '0';
    }

    const closeMenuBtn = () => {
        const pages = document.getElementById('pages');
        pages.style.left = '-100%';
    }
    /* END */
    

    /* OPEN CART BUTTON */
    const openCartBar = () => {
        const cart = document.querySelector('.cart');
        cart.style.right = '0';
    }
    /* END */


    /* DROPDOWN BUTTON */
    const showAllCategories = () => {
        document.getElementById("allCategoriesDropdown").style.display = "grid";
    }
                                
    const hideAllCategories = () => {
        document.getElementById("allCategoriesDropdown").style.display = "none";
    }
    /* END */


    /* MOBILE SEARCH BAR */
    const openMobileSearch = () => {
        const searchBtn = document.querySelector('.search-icon');
        const closeSearchBtn = document.querySelector('.search-close-icon');
        const searchBox = document.querySelector('.mobile-search-box');

        searchBox.style.display = 'block';
        closeSearchBtn.style.display = 'block';
        searchBtn.style.display = 'none';
    }

    const closeMobileSearch = () => {
        const searchBtn = document.querySelector('.search-icon');
        const closeSearchBtn = document.querySelector('.search-close-icon');
        const searchBox = document.querySelector('.mobile-search-box');

        searchBox.style.display = 'none';
        closeSearchBtn.style.display = 'none';
        searchBtn.style.display = 'block';
    }
    /* END */

    
    const goToWishlist = () => {
        navigate("/wishlist");
    };

    const goToWhatsApp = (phone) => {
        window.location.href = `https://api.whatsapp.com/send?phone=${phone}&text=I%20want%20to%20know%20about%20your%20products?`;
    };

    // Get logged-in user from localStorage
    const user = JSON.parse(localStorage.getItem('user'));

    const goToAccount = () => {
        if (user) {
            navigate("/dashboard");
        } else {
            navigate("/login");
        }
    };

    return (
        <>
            <nav
                id="home"
                style={{
                    position: "sticky",
                    top: "0",
                    zIndex: "1000",
                    background: "#fff",
                }}
            >
                <div className="container">
                    {/* Middle */}
                    <div className="inner p-1">
                        {/* Mobile Menu Button */}
                        <div className="mobile-menu" id="mobile-menu-btn">
                            <a onClick={openMenuBtn}>
                                <i className="ri-menu-2-line"></i>
                            </a>
                        </div>

                        {/* Order tracking Mobile */}
                        <Link
                            className="order-tracker-icon"
                            to="/order-tracking"
                            style={{ color: "#333", fontWeight: "500" }}
                        >
                            <span>
                                <b>
                                    <i
                                        style={{
                                            fontSize: "25px",
                                            padding: "0 20px",
                                        }}
                                        className="ri-map-pin-line"
                                    ></i>
                                </b>
                            </span>
                        </Link>

                        {/* Logo Area */}
                        <div className="logo pb-3 pt-2">
                            <Link to="/">
                                <img style={{ width: '70px' }} src={LOGO} />
                            </Link>
                        </div>

                        {/* Order tracking */}
                        <Link
                            className="order-tracker-icon-2"
                            to="/order-tracking"
                            style={{ color: "#333", fontWeight: "500" }}
                        >
                            <span>
                                <b>
                                    <i
                                        style={{ fontSize: "28px" }}
                                        className="ri-map-pin-line"
                                    ></i>
                                </b>
                            </span>
                        </Link>

                        {/* Start Search Bar */}
                        <div
                        className="search-area"
                        style={{ border: "none", margin: "0", padding: "0 20px" }}
                        >
                        <div className="search-row row">
                            <form
                                onSubmit={handleSearchSubmit} 
                                className="search-row dropdown"
                                style={{ display: "flex", alignItems: "center", position: "relative" }}
                            >
                            <input
                                id="input-box"
                                type="text"
                                value={searchTerm}
                                onChange={handleSearchChange}
                                placeholder="Search Your Product Here"
                                autoComplete="off"
                                className="form-control"
                                style={{
                                    width: "100px",
                                    flex: "1",
                                    border: "1px solid #ccc",
                                    borderRight: "none",
                                    borderRadius: "5px 0 0 5px",
                                    padding: "10px",
                                }}
                            />

                            <button
                                type="submit"
                                style={{
                                background: "#000",
                                border: "none",
                                padding: "10px 15px",
                                borderRadius: "0 5px 5px 0",
                                cursor: "pointer",
                                }}
                            >
                                <i
                                className="ri-search-line"
                                style={{ color: "#ffffff", fontSize: "18px" }}
                                ></i>
                            </button>

                            {/* Start Suggested Product List */}
                            <div
                                className="search-suggestions"
                                style={{
                                    position: "absolute",
                                    top: "100%",
                                    left: "0",
                                    width: "100%",
                                    background: "white",
                                    border: "1px solid #ccc",
                                    borderTop: "none",
                                    zIndex: "1000",
                                    display: suggestions.length ? "block" : "none",
                                }}
                            >
                                {suggestions.map((product) => (
                                    <Link 
                                        key={product.id} 
                                        to={product.link} 
                                        className="dropdown-item d-flex align-items-center p-2"
                                        onClick={() => setSuggestions([])} // close suggestions after click
                                        style={{ textDecoration: 'none', color: '#333' }}
                                    >
                                        <img
                                            src={product.img}
                                            alt={product.title}
                                            style={{
                                                width: '50px',
                                                height: '50px',
                                                objectFit: 'cover',
                                                marginRight: '10px'
                                            }}
                                        />
                                        <span style={{ flex: 1 }}>{product.title}</span>
                                        <span>৳ {product.selling_price}</span>
                                    </Link>
                                ))}
                            </div>
                            {/* End Suggested Product List */}

                            </form>
                        </div>

                        <div className="mobile-search-area">

                            <i 
                                className = "ri-search-line search-icon" 
                                onClick = {openMobileSearch}
                                style={{ fontSize: "25px" }}
                            >
                            </i>

                            <i 
                                className="ri-close-fill search-close-icon"
                                onClick = {closeMobileSearch}
                            >
                            </i>

                        </div>
                        </div>
                        {/* End Search Bar */}


                        {/* Wishlist for mobile */}
                        <div className="wish-logo">
                            <div className="cart-container">
                                <div
                                    onClick={goToWishlist}
                                    className="cart-icon"
                                    style={{ cursor: "pointer" }}
                                >
                                    <i
                                        className="ri-heart-line"
                                        style={{ fontSize: "25px" }}
                                    ></i>
                                </div>
                                <div className="cart-counter count-wish">{wishlistCount}</div>
                            </div>
                        </div>

                        {/* Button Area */}
                        <div
                            className="btn-area"
                            style={{
                                width: "auto",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "end",
                            }}
                        >
                            {/* Call */}
                            <div 
                                style={{cursor: 'pointer'}} 
                                className="call" 
                                onClick={() => goToWhatsApp(`${webInfo?.phone || "1XXXXXXXXX"}`)}
                            > 
                                <i className="ri-whatsapp-line"></i>
                                <div className="txt-area">
                                    <p className="bold-title">Call Now</p>
                                    <p className="gray-title">{webInfo?.phone || "01XXXXXXXXX"}</p>
                                </div>
                            </div>

                            {/* CartBar */}
                            <div className="cart-btn">
                                <div className="cart-container">
                                    <div
                                        onClick={openCartBar}
                                        className="cart-icon"
                                        style={{ cursor: "pointer" }}
                                    >
                                        <i className="ri-shopping-cart-2-line"></i>
                                    </div>
                                    <div className="cart-counter top-cart-counter" style={{background: '#ce4420'}}>
                                        {cartCount}
                                    </div>
                                </div>
                            </div>

                            {/* Wishlist */}
                            <div className="cart-btn">
                                <div className="cart-container">
                                    <div
                                        onClick={goToWishlist}
                                        className="cart-icon"
                                        style={{ cursor: "pointer" }}
                                    >
                                        <i className="ri-heart-line"></i>
                                    </div>
                                    <div className="cart-counter count-wish">{wishlistCount}</div>
                                </div>
                            </div>

                            {/* account */}
                            <div
                                className="prfl login-btn "
                                onClick={goToAccount}
                                style={{ cursor: "pointer", border: 'none' }}
                            >
                                <i 
                                    className="ri-user-line"
                                    style={{ fontSize: '36px' }}
                                ></i>
                                <div className="txt-area">
                                    <p className="bold-title">Account</p>
                                    <p className="gray-title">Login/Signup</p>
                                </div>
                            </div>
                        </div>
                        {/* END */}
                    </div>
                </div>

                {/* Inline style moved to CSS or removed */}

                {/* Bottom */}
                <div className="pages nav-page" id="pages">
                    <div className="container container-mobilebar">
                        <div className="hide-menu" id="mobile-menu-btn"
                        style={{
                            // display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'space-between',
                            padding: '0px 0',
                        }}
                        >
                            {/* Logo Area */}
                            
                            <div className='mt-3'>
                                <Link to="/">
                                    {webInfo?.logo ? <img style={{ width: '70px' }} src={LOGO} /> : <img style={{ width: '120px' }} src={webInfo?.logo} />}
                                </Link>
                            </div>
                            
                            <div
                                className="close-mobile-menu-btn pt-3"
                                style={{ textAlign: "right" }}
                            >
                                {/* Close Button */}
                                <button 
                                    onClick={closeMenuBtn}
                                    style={{
                                        width: '40px',
                                        height: '40px',
                                        borderRadius: '50%',
                                        border: 'none',
                                        background: '#f5f5f5',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        cursor: 'pointer',
                                        transition: 'all 0.2s',
                                    }}
                                    onMouseOver={(e) => {
                                        e.currentTarget.style.background = '#e8e8e8';
                                        e.currentTarget.style.transform = 'rotate(90deg)';
                                    }}
                                    onMouseOut={(e) => {
                                        e.currentTarget.style.background = '#f5f5f5';
                                        e.currentTarget.style.transform = 'rotate(0deg)';
                                    }}
                                >
                                    <i className="ri-close-line" style={{ fontSize: '22px', color: '#666' }}></i>
                                </button>
                            </div>
                            
                        </div>
                    </div><hr className='mobile-logo-line' />

                    <div className="container container-mobilebar">
                        <ul style={{ marginLeft: '-13px', fontWeight: 500, paddingLeft: '0' }}>

                            {/* Dropdown Category Menu */}
                            <li 
                                className="deks-cat" 
                                style={{position: 'relative',borderLeft: '1px solid #fff', borderRight: '1px solid #fff'}} 
                                onMouseOver={showAllCategories} 
                                onMouseOut={hideAllCategories}
                            >
                                <Link to="/categories">
                                    <div 
                                    className="nav-text text-uppercase px-3" 
                                    style={{padding: '10px', cursor: 'pointer'}}
                                    >
                                        All Categories <i class="ri-apps-2-line"></i>
                                    </div>
                                </Link>
                                <div 
                                    className="all-categories-dropdown" 
                                    id="allCategoriesDropdown"
                                >
                                    {categories.map((category) => (
                                    <div className="category-with-sub">
                                        <Link 
                                            to={category.link}
                                            className='text-uppercase'
                                        >
                                        {category.title}
                                        <i 
                                            className="ri-arrow-right-s-line" 
                                            style={{float: 'right'}}>
                                        </i>
                                        </Link>
                                        <div className="subcategory-dropdown">
                                            {category.sub_category.map((sub) => (
                                                <Link className='text-uppercase' key={sub.id} to={sub.link}>
                                                    {sub.title}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                    ))}
                                </div>
                            </li>
                            {/* End */}

                            <li style={{ padding: "10px 20px" }}>
                                <Link className='nav-text text-uppercase' to="/">
                                    Home
                                </Link>
                            </li>

                            <li style={{ padding: "10px 20px" }}>
                                <Link className='nav-text text-uppercase' to="/shop">
                                    Shop <i className="ri-store-2-line"></i>
                                </Link>
                            </li>
                            
                            
                            {/* Fetch Categories */}
                            {categories.map((category) => (
                                <li className='mobile-category-list' key={category.id} style={{ padding: "10px 20px" }}>
                                    <div className="dropdown">
                                        <button
                                            className="nav-text text-uppercase"
                                            onClick={() => dropdownBtn(category.id)}
                                        >
                                        {category.title}
                                        <i className="ri-arrow-down-s-line"></i>
                                        </button>

                                        <div className={`content content${category.id}`}>
                                        {category.sub_category.map((sub) => (
                                            <Link className='text-uppercase' key={sub.id} to={sub.link}>
                                            {sub.title}
                                            </Link>
                                        ))}
                                        </div>
                                    </div>
                                </li>
                            ))}
                            {/* End */}

                            <li style={{ padding: "10px 20px" }}>
                                <Link className='nav-text text-uppercase' to="/blog">
                                    Blog
                                </Link>
                            </li>

                            <li style={{ padding: "10px 20px" }}>
                                <Link className='nav-text text-uppercase' to="/about-us">
                                    About
                                </Link>
                            </li>

                            <li style={{ padding: "10px 20px" }}>
                                <Link className='nav-text text-uppercase' to="/contact-us">
                                    Contact
                                </Link>
                            </li>
                            
                        </ul>

                        <div className="mobile-menu-bottom">
                            <br />
                            <p className='px-2 mb-3'><b>Find Us</b></p>
                            <div className="address-info card card-body border p-4">
                                
                                <p><i className="ri-mail-line"></i> <span>{webInfo?.email}</span></p>
                                <p><i className="ri-phone-line"></i> <span>{webInfo?.phone}</span></p>
                                <p><i className="ri-map-pin-line"></i> <span>{webInfo?.address}</span></p>
                            </div>

                            <br />
                            {/* Social Links */}
                            <div className='px-2'>
                                <p style={{ 
                                    fontWeight: '700', 
                                    fontSize: '14px', 
                                    color: '#1a1a1a',
                                    marginBottom: '12px'
                                }}>
                                    Follow Us
                                </p>
                                <div style={{
                                    display: 'flex',
                                    gap: '10px',
                                    flexWrap: 'wrap'
                                }}>
                                    {webInfo?.fb_link && (
                                        <a 
                                            href={webInfo.fb_link} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            style={{
                                                width: '44px',
                                                height: '44px',
                                                borderRadius: '12px',
                                                background: '#fff',
                                                border: '1px solid #e8e8e8',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                transition: 'all 0.2s',
                                                textDecoration: 'none'
                                            }}
                                            onMouseOver={(e) => {
                                                e.currentTarget.style.background = '#1877f2';
                                                e.currentTarget.style.borderColor = '#1877f2';
                                                e.currentTarget.querySelector('i').style.color = '#fff';
                                            }}
                                            onMouseOut={(e) => {
                                                e.currentTarget.style.background = '#fff';
                                                e.currentTarget.style.borderColor = '#e8e8e8';
                                                e.currentTarget.querySelector('i').style.color = '#1877f2';
                                            }}
                                        >
                                            <i className="ri-facebook-circle-fill" style={{ 
                                                fontSize: '20px', 
                                                color: '#1877f2',
                                                transition: 'all 0.2s'
                                            }}></i>
                                        </a>
                                    )}
                                    {webInfo?.insta_link && (
                                        <a 
                                            href={webInfo.insta_link} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            style={{
                                                width: '44px',
                                                height: '44px',
                                                borderRadius: '12px',
                                                background: '#fff',
                                                border: '1px solid #e8e8e8',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                transition: 'all 0.2s',
                                                textDecoration: 'none'
                                            }}
                                            onMouseOver={(e) => {
                                                e.currentTarget.style.background = 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)';
                                                e.currentTarget.style.borderColor = 'transparent';
                                                e.currentTarget.querySelector('i').style.color = '#fff';
                                            }}
                                            onMouseOut={(e) => {
                                                e.currentTarget.style.background = '#fff';
                                                e.currentTarget.style.borderColor = '#e8e8e8';
                                                e.currentTarget.querySelector('i').style.color = '#e1306c';
                                            }}
                                        >
                                            <i className="ri-instagram-line" style={{ 
                                                fontSize: '20px', 
                                                color: '#e1306c',
                                                transition: 'all 0.2s'
                                            }}></i>
                                        </a>
                                    )}
                                    {webInfo?.yt_link && (
                                        <a 
                                            href={webInfo.yt_link} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            style={{
                                                width: '44px',
                                                height: '44px',
                                                borderRadius: '12px',
                                                background: '#fff',
                                                border: '1px solid #e8e8e8',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                transition: 'all 0.2s',
                                                textDecoration: 'none'
                                            }}
                                            onMouseOver={(e) => {
                                                e.currentTarget.style.background = '#ff0000';
                                                e.currentTarget.style.borderColor = '#ff0000';
                                                e.currentTarget.querySelector('i').style.color = '#fff';
                                            }}
                                            onMouseOut={(e) => {
                                                e.currentTarget.style.background = '#fff';
                                                e.currentTarget.style.borderColor = '#e8e8e8';
                                                e.currentTarget.querySelector('i').style.color = '#ff0000';
                                            }}
                                        >
                                            <i className="ri-youtube-line" style={{ 
                                                fontSize: '20px', 
                                                color: '#ff0000',
                                                transition: 'all 0.2s'
                                            }}></i>
                                        </a>
                                    )}
                                    {webInfo?.twitter_link && (
                                        <a 
                                            href={webInfo.twitter_link} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            style={{
                                                width: '44px',
                                                height: '44px',
                                                borderRadius: '12px',
                                                background: '#fff',
                                                border: '1px solid #e8e8e8',
                                                display: 'flex',
                                                alignItems: 'center',
                                                justifyContent: 'center',
                                                transition: 'all 0.2s',
                                                textDecoration: 'none'
                                            }}
                                            onMouseOver={(e) => {
                                                e.currentTarget.style.background = '#000';
                                                e.currentTarget.style.borderColor = '#000';
                                                e.currentTarget.querySelector('i').style.color = '#fff';
                                            }}
                                            onMouseOut={(e) => {
                                                e.currentTarget.style.background = '#fff';
                                                e.currentTarget.style.borderColor = '#e8e8e8';
                                                e.currentTarget.querySelector('i').style.color = '#000';
                                            }}
                                        >
                                            <i className="ri-twitter-x-line" style={{ 
                                                fontSize: '20px', 
                                                color: '#000',
                                                transition: 'all 0.2s'
                                            }}></i>
                                        </a>
                                    )}
                                </div>
                            </div>
                            <br />
                        </div>

                    </div><hr className="mobile-menu-bottom" />

                    <div className="container container-mobilebar mobile-menu-bottom">
                        
                        <p className="copyright mb-3" style={{ color: '#000000ff' }}>
                        © 2025 <a style={{ color: '#000' }}>{webInfo?.name}</a>. All rights reserved.
                        </p>
                        {/* End First Bottom Navbar */}
                    </div>
                </div>

                <div className="container">
                    {/* Search Bar For Mobile */}
                    <div className="mobile-search-box">
                        <form
                            onSubmit={handleSearchSubmit}
                            style={{
                                display: "flex",
                                alignItems: "center",
                                position: "relative",
                            }}
                        >
                            <input
                                id="input-box-mobile"
                                type="text"
                                name="query"
                                value={searchTerm}
                                onChange={handleSearchChange}
                                placeholder="Search Your Product Here"
                                autoComplete="off"
                                className="form-control"
                                style={{
                                    flex: 1,
                                    border: "1px solid #ccc",
                                    borderRight: "none",
                                    borderRadius: "5px 0 0 5px",
                                    padding: "10px",
                                }}
                            />

                            <button
                                type="submit"
                                style={{
                                    background: "#000",
                                    border: "none",
                                    padding: "10px 15px",
                                    borderRadius: "0 5px 5px 0",
                                    cursor: "pointer",
                                }}
                            >
                                <i
                                    className="ri-search-line"
                                    style={{
                                        color: "#fff",
                                        fontSize: "18px",
                                    }}
                                ></i>
                            </button>


                            <div
                                className="search-suggestions-mobile"
                                style={{
                                    position: "absolute",
                                    top: "100%",
                                    left: 0,
                                    width: "100%",
                                    background: "white",
                                    border: "1px solid #ccc",
                                    borderTop: "none",
                                    zIndex: "1000",
                                    display: suggestions.length ? "block" : "none",
                                    maxHeight: "250px",
                                    overflowY: "auto"
                                }}
                            >
                                {suggestions.map((product) => (
                                    <Link 
                                        key={product.id} 
                                        to={product.link} 
                                        className="dropdown-item d-flex align-items-center p-2"
                                        onClick={() => setSuggestions([])} // close list after click
                                        style={{ textDecoration: 'none', color: '#333' }}
                                    >
                                        <img
                                            src={product.img}
                                            alt={product.title}
                                            style={{
                                                width: '50px',
                                                height: '50px',
                                                objectFit: 'cover',
                                                marginRight: '10px'
                                            }}
                                        />
                                        <span style={{ flex: 1 }}>{product.title}</span>
                                        <span>৳ {product.selling_price}</span>
                                    </Link>
                                ))}
                            </div>

                        </form>
                    </div>
                </div>
            </nav>
        </>
    );
}

export default Navbar;
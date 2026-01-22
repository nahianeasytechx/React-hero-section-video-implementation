import { useState, useRef, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useCart } from "../CartContext";
import { useWishlist } from "../WishlistContext";
import useWebInfo from "../data/useWebInfo";
import LOGO from "../assets/img/logo.png";
import useProducts from "../data/useProducts";
import useCategories from "../data/useCategories";

function Navbar() {
  const navigate = useNavigate();
  const { webInfo } = useWebInfo();
  const { products } = useProducts();
  const { categories } = useCategories();
  const { cartCount } = useCart();
  const { wishlistCount } = useWishlist();

  const [searchTerm, setSearchTerm] = useState("");
  const [suggestions, setSuggestions] = useState([]);
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showCategoriesDropdown, setShowCategoriesDropdown] = useState(false);
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [isDropdownHovered, setIsDropdownHovered] = useState(false);
  const [isTriggerHovered, setIsTriggerHovered] = useState(false);

  const categoriesDropdownRef = useRef(null);
  const categoriesTriggerRef = useRef(null);
  const leaveTimerRef = useRef(null);

  // Search functionality
  const handleSearchChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    if (value.length > 0) {
      const filtered = products.filter((p) =>
        p.title.toLowerCase().includes(value.toLowerCase()),
      );
      setSuggestions(filtered.slice(0, 8)); // Limit to 8 suggestions
    } else {
      setSuggestions([]);
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchTerm.trim() !== "") {
      navigate(`/search-results?query=${encodeURIComponent(searchTerm)}`);
      setSuggestions([]);
      setSearchTerm("");
    }
  };

  // Navigation handlers
  const goToWishlist = () => navigate("/wishlist");

  const goToWhatsApp = (phone) => {
    window.location.href = `https://api.whatsapp.com/send?phone=${phone}&text=I%20want%20to%20know%20about%20your%20products?`;
  };

  const user = JSON.parse(localStorage.getItem("user"));
  const goToAccount = () => {
    if (user) {
      navigate("/dashboard");
    } else {
      navigate("/login");
    }
  };

  // Cart functionality
  const openCartBar = () => {
    const cart = document.querySelector(".cart");
    if (cart) cart.style.right = "0";
  };

  // Handle categories dropdown hover
  const handleTriggerMouseEnter = () => {
    clearTimeout(leaveTimerRef.current);
    setIsTriggerHovered(true);
    setShowCategoriesDropdown(true);
  };

  const handleTriggerMouseLeave = () => {
    setIsTriggerHovered(false);
    if (!isDropdownHovered) {
      leaveTimerRef.current = setTimeout(() => {
        if (!isDropdownHovered) {
          setShowCategoriesDropdown(false);
          setHoveredCategory(null);
        }
      }, 150);
    }
  };

  const handleDropdownMouseEnter = () => {
    clearTimeout(leaveTimerRef.current);
    setIsDropdownHovered(true);
  };

  const handleDropdownMouseLeave = () => {
    setIsDropdownHovered(false);
    if (!isTriggerHovered) {
      leaveTimerRef.current = setTimeout(() => {
        if (!isTriggerHovered) {
          setShowCategoriesDropdown(false);
          setHoveredCategory(null);
        }
      }, 150);
    }
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        categoriesDropdownRef.current &&
        !categoriesDropdownRef.current.contains(event.target) &&
        categoriesTriggerRef.current &&
        !categoriesTriggerRef.current.contains(event.target)
      ) {
        setShowCategoriesDropdown(false);
        setHoveredCategory(null);
        setIsDropdownHovered(false);
        setIsTriggerHovered(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      clearTimeout(leaveTimerRef.current);
    };
  }, []);

  // Close mobile menu when pressing Escape
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setShowMobileMenu(false);
        setShowMobileSearch(false);
      }
    };

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, []);

  // Mobile subcategory toggle
  const [expandedCategories, setExpandedCategories] = useState({});
  const toggleCategory = (categoryId) => {
    setExpandedCategories((prev) => ({
      ...prev,
      [categoryId]: !prev[categoryId],
    }));
  };

  // Get subcategories for hovered category
  const getSubcategories = () => {
    if (!hoveredCategory || !categories) return [];
    const category = categories.find((c) => c.id === hoveredCategory);
    return category?.sub_category || [];
  };

  // Get category title for hovered category
  const getCategoryTitle = () => {
    if (!hoveredCategory || !categories) return "";
    const category = categories.find((c) => c.id === hoveredCategory);
    return category?.title || "";
  };

  // Get category link for hovered category
  const getCategoryLink = () => {
    if (!hoveredCategory || !categories) return "#";
    const category = categories.find((c) => c.id === hoveredCategory);
    return category?.link || "#";
  };

  return (
    <>
      <nav className="compact-navbar">
        <div className="nav-container">
          {/* Mobile menu button */}
          <button
            className="mobile-menu-btn"
            onClick={() => setShowMobileMenu(true)}
            aria-label="Open menu"
          >
            <i className="ri-menu-2-line"></i>
          </button>

          {/* Logo */}
          <div className="nav-logo">
            <Link to="/">
              <img src={LOGO} alt={webInfo?.name || "Logo"} />
            </Link>
          </div>


          <div className="">
            {/* Action Buttons */}
            <div className="nav-actions">
                        {/* Mobile search button */}
          <button
            className="mobile-search-btn"
            onClick={() => setShowMobileSearch(true)}
            aria-label="Search"
          >
            <i className="ri-search-line"></i>
          </button>
              {/* Desktop Categories Dropdown - FIXED */}
              <div className="desktop-categories">
                <div
                  ref={categoriesTriggerRef}
                  className="categories-dropdown-trigger"
                  onMouseEnter={handleTriggerMouseEnter}
                  onMouseLeave={handleTriggerMouseLeave}
                >
                  <i className="ri-apps-2-line"></i>
                  <span>All Categories</span>
                  <i className="ri-arrow-down-s-line"></i>
                </div>

                {showCategoriesDropdown &&
                  categories &&
                  categories.length > 0 && (
                    <div
                      ref={categoriesDropdownRef}
                      className="categories-dropdown"
                      onMouseEnter={handleDropdownMouseEnter}
                      onMouseLeave={handleDropdownMouseLeave}
                    >
                      <div className="categories-dropdown-container">
                        {/* Subcategories Column - ALWAYS VISIBLE */}
                        <div className="subcategories-column">
                          {hoveredCategory ? (
                            <>
                              <div className="subcategories-header">
                                <h4>{getCategoryTitle()}</h4>
                                <Link
                                  to={getCategoryLink()}
                                  className="view-all-link"
                                  onClick={() => {
                                    setShowCategoriesDropdown(false);
                                    setHoveredCategory(null);
                                  }}
                                >
                                  View All{" "}
                                  <i className="ri-arrow-right-line"></i>
                                </Link>
                              </div>

                              <div className="subcategories-grid">
                                {getSubcategories().length > 0 ? (
                                  getSubcategories()
                                    .slice(0, 12) // Limit to 12 subcategories
                                    .map((sub) => (
                                      <Link
                                        key={sub.id}
                                        to={sub.link}
                                        className="subcategory-item"
                                        onClick={() => {
                                          setShowCategoriesDropdown(false);
                                          setHoveredCategory(null);
                                        }}
                                      >
                                        {sub.title}
                                      </Link>
                                    ))
                                ) : (
                                  <div className="no-subcategories">
                                    No subcategories available
                                  </div>
                                )}
                              </div>
                            </>
                          ) : (
                            <div className="select-category-message">
                              <div className="message-icon">
                                <i className="ri-arrow-left-line"></i>
                              </div>
                              <h4>Select a Category</h4>
                              <p>
                                Hover over a category to see its subcategories
                              </p>
                            </div>
                          )}
                        </div>
                        <div className="categories-column">
                          {categories.map((category) => (
                            <div
                              key={category.id}
                              className={`category-menu-item ${hoveredCategory === category.id ? "active" : ""}`}
                              onMouseEnter={() =>
                                setHoveredCategory(category.id)
                              }
                            >
                              <Link
                                to={category.link}
                                className="category-link"
                                onClick={() => {
                                  setShowCategoriesDropdown(false);
                                  setHoveredCategory(null);
                                }}
                              >
                                {category.sub_category &&
                                  category.sub_category.length > 0 && (
                                    <i className="ri-arrow-left-s-line"></i>
                                  )}
                                <span>{category.title}</span>
                              </Link>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
              </div>
              {/* <div className="nav-search">
                <form onSubmit={handleSearchSubmit} className="search-form">
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={handleSearchChange}
                    placeholder="Search products..."
                    autoComplete="off"
                  />
                  <button type="submit" aria-label="Search">
                    <i className="ri-search-line"></i>
                  </button>
                  {suggestions.length > 0 && (
                    <div className="search-suggestions">
                      {suggestions.map((product) => (
                        <Link
                          key={product.id}
                          to={product.link}
                          onClick={() => {
                            setSuggestions([]);
                            setSearchTerm("");
                          }}
                          className="suggestion-item"
                        >
                          <img src={product.img} alt={product.title} />
                          <div className="suggestion-info">
                            <span className="suggestion-title">
                              {product.title}
                            </span>
                            <span className="price">
                              ৳ {product.selling_price}
                            </span>
                          </div>
                        </Link>
                      ))}
                    </div>
                  )}
                </form>
              </div> */}

              {/* Contact */}
              <button
                className="nav-action-btn contact-btn"
                onClick={() => goToWhatsApp(webInfo?.phone || "1XXXXXXXXX")}
                title="Contact us"
              >
                <i className="ri-whatsapp-line"></i>
              </button>

              {/* Wishlist */}
              <button
                className="nav-action-btn wishlist-btn d-none d-lg-block"
                onClick={goToWishlist}
                title="Wishlist"
              >
                <i className="ri-heart-line"></i>
                {wishlistCount > 0 && (
                  <span className="action-counter">{wishlistCount}</span>
                )}
              </button>

              {/* Cart */}
              <button
                className="nav-action-btn cart-btn"
                onClick={openCartBar}
                title="Cart"
              >
                <i className="ri-shopping-cart-2-line"></i>
                {cartCount > 0 && (
                  <span className="action-counter">{cartCount}</span>
                )}
              </button>

              {/* Account */}
              <button
                className="nav-action-btn account-btn"
                onClick={goToAccount}
                title={user ? "My Account" : "Login/Signup"}
              >
                <i className="ri-user-line"></i>
              </button>
              {/* Order Tracking - Desktop */}
              <Link
                to="/order-tracking"
                className="desktop-order-tracker"
                title="Track order"
              >
                <i className="ri-map-pin-line"></i>
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {showMobileMenu && (
          <div className="mobile-menu-overlay">
            <div className="mobile-menu-content">
              {/* Header */}
              <div className="mobile-menu-header">
                <Link to="/" onClick={() => setShowMobileMenu(false)}>
                  <img src={LOGO} alt={webInfo?.name || "Logo"} />
                </Link>
                <button
                  className="close-menu-btn"
                  onClick={() => setShowMobileMenu(false)}
                  aria-label="Close menu"
                >
                  <i className="ri-close-line"></i>
                </button>
              </div>

              {/* Navigation Links */}
              <div className="mobile-nav-links">
                <Link
                  to="/"
                  onClick={() => setShowMobileMenu(false)}
                  className="mobile-nav-link"
                >
                  <i className="ri-home-line"></i> Home
                </Link>
                <Link
                  to="/shop"
                  onClick={() => setShowMobileMenu(false)}
                  className="mobile-nav-link"
                >
                  <i className="ri-store-line"></i> Shop
                </Link>

                {/* Mobile Categories - FIXED */}
                <div className="mobile-categories-section">
                  <div className="mobile-categories-title">
                    <i className="ri-apps-2-line"></i> Categories
                  </div>
                  {categories &&
                    categories.map((category) => (
                      <div key={category.id} className="mobile-category">
                        <div
                          className="mobile-category-header"
                          onClick={() => toggleCategory(category.id)}
                        >
                          <span>{category.title}</span>
                          {category.sub_category &&
                            category.sub_category.length > 0 && (
                              <i
                                className={`ri-arrow-right-s-line ${expandedCategories[category.id] ? "expanded" : ""}`}
                              ></i>
                            )}
                        </div>

                        {expandedCategories[category.id] &&
                          category.sub_category && (
                            <div className="mobile-subcategories">
                              {category.sub_category.map((sub) => (
                                <Link
                                  key={sub.id}
                                  to={sub.link}
                                  onClick={() => setShowMobileMenu(false)}
                                  className="mobile-subcategory-link"
                                >
                                  {sub.title}
                                </Link>
                              ))}
                              <Link
                                to={category.link}
                                onClick={() => setShowMobileMenu(false)}
                                className="mobile-subcategory-link view-all"
                              >
                                View All <i className="ri-arrow-right-line"></i>
                              </Link>
                            </div>
                          )}
                      </div>
                    ))}
                </div>

                <Link
                  to="/blog"
                  onClick={() => setShowMobileMenu(false)}
                  className="mobile-nav-link"
                >
                  <i className="ri-article-line"></i> Blog
                </Link>
                <Link
                  to="/about-us"
                  onClick={() => setShowMobileMenu(false)}
                  className="mobile-nav-link"
                >
                  <i className="ri-information-line"></i> About
                </Link>
                <Link
                  to="/contact-us"
                  onClick={() => setShowMobileMenu(false)}
                  className="mobile-nav-link"
                >
                  <i className="ri-contacts-line"></i> Contact
                </Link>
                <Link
                  to="/order-tracking"
                  onClick={() => setShowMobileMenu(false)}
                  className="mobile-nav-link"
                >
                  <i className="ri-map-pin-line"></i> Track Order
                </Link>
              </div>

              {/* Contact Info */}
              <div className="mobile-contact-info">
                <h4>
                  <i className="ri-contacts-line"></i> Contact Us
                </h4>
                {webInfo?.email && (
                  <p>
                    <i className="ri-mail-line"></i> {webInfo.email}
                  </p>
                )}
                {webInfo?.phone && (
                  <p>
                    <i className="ri-phone-line"></i> {webInfo.phone}
                  </p>
                )}
                {webInfo?.address && (
                  <p>
                    <i className="ri-map-pin-line"></i> {webInfo.address}
                  </p>
                )}
              </div>

              {/* Social Links */}
              <div className="mobile-social-links">
                <h4>
                  <i className="ri-share-line"></i> Follow Us
                </h4>
                <div className="social-icons">
                  {webInfo?.fb_link && (
                    <a
                      href={webInfo.fb_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-icon facebook"
                    >
                      <i className="ri-facebook-circle-fill"></i>
                    </a>
                  )}
                  {webInfo?.insta_link && (
                    <a
                      href={webInfo.insta_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-icon instagram"
                    >
                      <i className="ri-instagram-line"></i>
                    </a>
                  )}
                  {webInfo?.yt_link && (
                    <a
                      href={webInfo.yt_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-icon youtube"
                    >
                      <i className="ri-youtube-line"></i>
                    </a>
                  )}
                  {webInfo?.twitter_link && (
                    <a
                      href={webInfo.twitter_link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-icon twitter"
                    >
                      <i className="ri-twitter-x-line"></i>
                    </a>
                  )}
                </div>
              </div>

              {/* Copyright */}
              <div className="mobile-copyright">
                © {new Date().getFullYear()} {webInfo?.name || "Shop"}. All
                rights reserved.
              </div>
            </div>
          </div>
        )}

        {/* Mobile Search Overlay */}
        {showMobileSearch && (
          <div className="mobile-search-overlay">
            <div className="mobile-search-content">
              <div className="mobile-search-header">
                <form
                  onSubmit={handleSearchSubmit}
                  className="mobile-search-form"
                >
                  <input
                    type="text"
                    value={searchTerm}
                    onChange={handleSearchChange}
                    placeholder="Search products..."
                    autoComplete="off"
                    autoFocus
                  />
                  <button type="submit">
                    <i className="ri-search-line"></i>
                  </button>
                </form>
                <button
                  className="close-search-btn"
                  onClick={() => {
                    setShowMobileSearch(false);
                    setSearchTerm("");
                    setSuggestions([]);
                  }}
                >
                  <i className="ri-close-line"></i>
                </button>
              </div>

              {suggestions.length > 0 && (
                <div className="mobile-search-suggestions">
                  {suggestions.map((product) => (
                    <Link
                      key={product.id}
                      to={product.link}
                      onClick={() => {
                        setSuggestions([]);
                        setSearchTerm("");
                        setShowMobileSearch(false);
                      }}
                      className="mobile-suggestion-item"
                    >
                      <img src={product.img} alt={product.title} />
                      <div className="mobile-suggestion-info">
                        <span className="mobile-suggestion-title">
                          {product.title}
                        </span>
                        <span className="mobile-price">
                          ৳ {product.selling_price}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </>
  );
}

export default Navbar;

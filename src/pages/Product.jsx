import React, { useState, useEffect, useRef } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useCart } from "../CartContext";
import Header from "../components/Header";
import Footer from "../components/Footer";
import useWebInfo from "../data/useWebInfo";
import Swal from "sweetalert2";
import Skeleton from '@mui/material/Skeleton';

// Swiper Imports
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

// Product Data
import ProductCard from "../components/ProductCard";
import useProducts from '../data/useProducts';
import useSizes from '../data/useSizes';
import { dataLayerPush } from "../assets/js/main";

// Custom Hooks
import useSubmitReview from '../data/useSubmitReview';
import useReviews from '../data/useReviews';
import { useTranslation } from "react-i18next";

function Product() {
  const { sizes } = useSizes();
  const { products } = useProducts();
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();

  const [quantity, setQuantity] = useState(1);
  const [size, setSize] = useState("");
  const { webInfo } = useWebInfo();
  const [activeTab, setActiveTab] = useState("description");
  const { t, i18n } = useTranslation();
  
  // Language toggle state
  const [isBangla, setIsBangla] = useState(i18n.language === "bn");

  // Function to switch languages with toggle effect
  const toggleLanguage = () => {
    const newLang = isBangla ? "en" : "bn";
    i18n.changeLanguage(newLang);
    setIsBangla(!isBangla);
    
    // Add subtle feedback
    const toggleBtn = document.querySelector('.language-toggle-btn');
    if (toggleBtn) {
      toggleBtn.classList.add('toggle-animate');
      setTimeout(() => {
        toggleBtn.classList.remove('toggle-animate');
      }, 300);
    }
  };
  
  // Review states
  const [reviewForm, setReviewForm] = useState({
    rating: 5,
    comment: ""
  });

  // Find product by slug
  const product = products.find(p => p.product_slug === slug) || {};
  
  // Use custom hooks with product ID
  const { submitReview, submitting, error: submitError } = useSubmitReview();
  const { 
    reviews: productReviews, 
    loading: reviewsLoading, 
    error: fetchError,
    stats: reviewStats,
    refreshReviews 
  } = useReviews(product?.id); // Pass product.id here

  // User state
  const [user, setUser] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const orderNow = (product) => {
    addToCart(product, false);
    navigate("/checkout");
  };

  const {
    id: productId, // Rename to avoid confusion
    img, img2, img3, img4, 
    title, category, category_slug,
    sub_category, sub_category_slug, 
    regular_price, selling_price,
    avilable_stock, product_code, 
    Product_keyword, short_description,
    long_description
  } = product;

  const loggedRef = useRef(false);

  useEffect(() => {
    loggedRef.current = false;
  }, [slug]);
  
  useEffect(() => {
    if (loggedRef.current) return;
    if (!product || !product.id) return;
  
    dataLayerPush("view_item", {
      code: product.id,
      name: product.title,
      price: product.selling_price,
      category: product.category,
      subCategory: product.sub_category,
    });
  
    loggedRef.current = true;
  }, [product, slug]);

  // User authentication
  useEffect(() => {
    const checkUser = () => {
      try {
        const userData = localStorage.getItem('currentUser');
        if (userData) {
          const parsedUser = JSON.parse(userData);
          if (parsedUser && parsedUser.id && parseInt(parsedUser.id) > 0) {
            setUser(parsedUser);
            setIsLoggedIn(true);
            return;
          }
        }
        
        // Create a new user
        createNewUser();
      } catch (error) {
        console.error('Error checking user:', error);
        createNewUser();
      }
    };

    const createNewUser = () => {
      const newUserId = Math.floor(Math.random() * 10000) + 1;
      const newUser = {
        id: newUserId,
        name: `User_${newUserId}`,
        created_at: new Date().toISOString()
      };
      
      localStorage.setItem('currentUser', JSON.stringify(newUser));
      setUser(newUser);
      setIsLoggedIn(true);
    };

    checkUser();
  }, []);

  // Filter reviews based on user_id != 0 condition
  const filteredReviews = Array.isArray(productReviews) 
    ? productReviews.filter(review => 
        review.user_id && parseInt(review.user_id) !== 0
      ) 
    : [];

  // Handle review form submission
  const handleReviewSubmit = async (e) => {
    e.preventDefault();

    if (!product || !product.id) {
      Swal.fire({
        icon: 'error',
        title: 'Product not found',
        text: 'Unable to submit review for this product.'
      });
      return;
    }

    // Check if user is logged in
    if (!user || !user.id || parseInt(user.id) === 0) {
      Swal.fire({
        icon: 'error',
        title: 'Login Required',
        text: 'Please refresh the page to get a valid user ID.'
      });
      return;
    }

    // Check if review comment is not empty
    if (!reviewForm.comment.trim()) {
      Swal.fire({
        icon: "error",
        title: "Review Required",
        text: "Please write your review before submitting.",
      });
      return;
    }

    // Submit the review using the hook
    const result = await submitReview(
      product.id,
      reviewForm.rating,
      reviewForm.comment
    );

    if (result.success) {
      // Reset form
      setReviewForm({ rating: 5, comment: "" });
      
      // Refresh reviews
      refreshReviews();
      
      Swal.fire({
        icon: "success",
        title: "Review Submitted!",
        text: result.message,
        timer: 2000
      });
      
    } else {
      Swal.fire({
        icon: "error",
        title: "Submission Failed",
        text: result.message || submitError || "Failed to submit review"
      });
    }
  };

  const productSizes = sizes.find(s => s.product_slug === slug)?.sizes || [];
  const [mainImage, setMainImage] = useState("");

  useEffect(() => {
    if (product) {
      const thumbnails = [product.img, product.img2, product.img3, product.img4].filter(Boolean);
      if (thumbnails.length > 0) {
        setMainImage(thumbnails[0]);
      }
    }
  }, [product]);

  const imgRef = useRef(null);
  const containerRef = useRef(null);
  const scale = 2.5;

  const handleMouseMove = (e) => {
    const container = containerRef.current;
    const imgEl = imgRef.current;
    if (!container || !imgEl) return;

    const rect = container.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;

    imgEl.style.transformOrigin = `${x}% ${y}%`;
    imgEl.style.transform = `scale(${scale})`;
  };

  const handleMouseLeave = () => {
    const imgEl = imgRef.current;
    if (!imgEl) return;
    imgEl.style.transform = "scale(1)";
  };

  const goToWhatsApp = (phone) => {
    window.location.href = `https://api.whatsapp.com/send?phone=${phone}&text=I%20want%20to%20know%20about%20your%20products?`;
  };

  const callBDNumber = (phone) => {
    window.location.href = `tel:+880${phone}`;
  };

  const goToMessenger = (username) => {
    window.location.href = `https://m.me/${username}`;
  };

  const [mainImgLoaded, setMainImgLoaded] = useState(false);
  const isProductLoading = !product || !product.title;

  const discountPercent = regular_price && selling_price 
    ? Math.round(((regular_price - selling_price) / regular_price) * 100)
    : 0;

  // Format date helper
  const formatDate = (dateString) => {
    if (!dateString) return 'Date unknown';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', { 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
      });
    } catch (error) {
      return dateString;
    }
  };

  // Get user initials for avatar
  const getUserInitials = (name) => {
    if (!name) return "U";
    return name
      .split(' ')
      .map(part => part.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Check if current user has already reviewed this product
  const hasUserReviewed = user && productId ? 
    filteredReviews.some(review => parseInt(review.user_id) === parseInt(user.id)) : 
    false;

  return (
    <>
      <Header />



    <style>{`
        /* Base Styles */
        b {
          font-weight: 700;
        }

        .modern-product-page {
          padding: 20px 0;
        }

        /* Breadcrumb */
        .product-breadcrumb {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 40px;
          font-size: 14px;
          color: #6c757d;
          flex-wrap: wrap;
        }

        .product-breadcrumb a {
          color: #004d1f;
          text-decoration: none;
          transition: color 0.3s;
        }

        .product-breadcrumb a:hover {
          color: #00802f;
        }

        /* Product Container */
        .modern-product-container {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 60px;
          margin-bottom: 80px;
        }

        /* Product Gallery */
        .product-gallery {
          height: fit-content;
        }

        .main-image-wrapper {
          position: relative;
          border-radius: 24px;
          overflow: hidden;
          background: white;
          box-shadow: 0 20px 60px rgba(0,0,0,0.1);
          margin-bottom: 20px;
          aspect-ratio: 1/1;
        }

        .discount-badge {
          position: absolute;
          top: 20px;
          right: 20px;
          background: linear-gradient(135deg, #f73232ff, #ee5a6f);
          color: white;
          padding: 8px 16px;
          border-radius: 50px;
          font-weight: 700;
          font-size: 14px;
          z-index: 10;
          box-shadow: 0 4px 15px rgba(255,107,107,0.4);
        }

        .stock-badge {
          position: absolute;
          top: 20px;
          left: 20px;
          background: rgba(255,255,255,0.95);
          backdrop-filter: blur(10px);
          padding: 8px 16px;
          border-radius: 50px;
          font-weight: 600;
          font-size: 13px;
          z-index: 10;
          box-shadow: 0 4px 15px rgba(0,0,0,0.1);
        }

        .stock-badge.in-stock {
          color: #00802f;
          border: 2px solid #00802f;
        }

        .stock-badge.out-stock {
          color: #dc3545;
          border: 2px solid #dc3545;
        }

        .img-zoom {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
          cursor: zoom-in;
        }

        .thumbnail-grid {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 12px;
        }

        .thumbnail {
          aspect-ratio: 1/1;
          border-radius: 16px;
          overflow: hidden;
          cursor: pointer;
          border: 3px solid transparent;
          transition: all 0.3s ease;
          background: white;
        }

        .thumbnail:hover {
          transform: translateY(-4px);
          box-shadow: 0 8px 20px rgba(0,0,0,0.15);
        }

        .thumbnail.active {
          border-color: #004d1f;
          box-shadow: 0 8px 25px rgba(0,77,31,0.3);
        }

        .thumbnail img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        /* Product Info */
        .product-info {
          background: white;
          border-radius: 24px;
          padding: 40px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.08);
        }

        .product-title {
          font-size: 36px;
          font-weight: 800;
          color: #212529;
          margin-bottom: 16px;
          line-height: 1.2;
        }

        .category-links {
          display: flex;
          align-items: center;
          gap: 8px;
          margin-bottom: 24px;
          font-size: 14px;
          color: #6c757d;
          flex-wrap: wrap;
        }

        .category-links a {
          color: #004d1f;
          text-decoration: none;
          font-weight: 600;
          transition: all 0.3s;
          padding: 4px 12px;
          border-radius: 8px;
        }

        .category-links a:hover {
          background: #e8f5e9;
          color: #00802f;
        }

        .product-description {
          color: #495057;
          line-height: 1.8;
          margin-bottom: 32px;
          font-size: 15px;
        }

        /* Price Section */
        .price-section {
          background: linear-gradient(135deg, #e8f5e9 0%, #f1f8f4 100%);
          border-radius: 16px;
          padding: 24px;
          margin-bottom: 32px;
        }

        .price-row {
          display: flex;
          align-items: center;
          gap: 20px;
          margin-bottom: 8px;
          flex-wrap: wrap;
        }

        .current-price {
          font-size: 42px;
          font-weight: 900;
          color: #004d1f;
          display: flex;
          align-items: center;
        }

        .original-price {
          font-size: 24px;
          color: #adb5bd;
          text-decoration: line-through;
          font-weight: 600;
        }

        .save-amount {
          color: #00802f;
          font-weight: 700;
          font-size: 14px;
        }

        /* Size Selector */
        .size-selector {
          margin-bottom: 32px;
        }

        .size-label {
          font-weight: 700;
          font-size: 16px;
          color: #212529;
          margin-bottom: 12px;
          display: block;
        }

        .size-grid {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
        }

        .size-btn {
          padding: 12px 24px;
          border: 2px solid #dee2e6;
          background: white;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 600;
          font-size: 15px;
          color: #495057;
        }

        .size-btn:hover:not(:disabled) {
          border-color: #004d1f;
          background: #f8f9fa;
          transform: translateY(-2px);
        }

        .size-btn.active {
          background: #004d1f;
          color: white;
          border-color: #004d1f;
          box-shadow: 0 4px 15px rgba(0,77,31,0.3);
        }

        .size-btn:disabled {
          opacity: 0.4;
          cursor: not-allowed;
          text-decoration: line-through;
        }

        /* Quantity Section */
        .quantity-section {
          display: flex;
          align-items: center;
          gap: 16px;
          margin-bottom: 24px;
          flex-wrap: wrap;
        }

        .quantity-label {
          font-weight: 700;
          font-size: 16px;
          color: #212529;
        }

        .quantity-control {
          display: flex;
          align-items: center;
          background: white;
          border: 2px solid #dee2e6;
          border-radius: 12px;
          overflow: hidden;
        }

        .quantity-btn {
          width: 44px;
          height: 44px;
          border: none;
          background: #f8f9fa;
          cursor: pointer;
          font-size: 20px;
          font-weight: 700;
          color: #495057;
          transition: all 0.2s;
        }

        .quantity-btn:hover {
          background: #004d1f;
          color: white;
        }

        .quantity-display {
          min-width: 60px;
          text-align: center;
          font-weight: 700;
          font-size: 18px;
          color: #212529;
        }

        /* Action Buttons */
        .action-buttons {
          display: flex;
          gap: 12px;
          margin-bottom: 32px;
          margin-top: 25px;
        }

        .primary-btn {
          padding: 18px 32px;
          border: none;
          border-radius: 12px;
          font-weight: 700;
          font-size: 16px;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
        }

        .buy-now-btn {
          background: white;
          color: #212529;
          border: 2px solid #212529;
        }

        .buy-now-btn:hover:not(:disabled) {
          background: #212529;
          color: white;
          transform: translateY(-2px);
        }

        .primary-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        /* Contact Section */
        .contact-section {
          border-top: 2px solid #e9ecef;
          padding-top: 24px;
        }

        .contact-title {
          font-weight: 700;
          font-size: 16px;
          color: #212529;
          margin-bottom: 12px;
        }

        .contact-buttons {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 8px;
        }

        .contact-btn {
          padding: 12px;
          border: 2px solid;
          background: white;
          border-radius: 10px;
          cursor: pointer;
          transition: all 0.3s;
          font-weight: 600;
          font-size: 18px;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
        }

        .contact-btn.phone {
          border-color: #000000ff;
          color: #000000ff;
        }

        .contact-btn.phone:hover {
          background: #000000ff;
          color: white;
        }

        .contact-btn.whatsapp {
          border-color: #25d366;
          color: #25d366;
        }

        .contact-btn.whatsapp:hover {
          background: #25d366;
          color: white;
        }

        .contact-btn.messenger {
          border-color: #0084ff;
          color: #0084ff;
        }

        .contact-btn.messenger:hover {
          background: #0084ff;
          color: white;
        }

        /* Tabs Section */
        .tabs-section {
          background: white;
          border-radius: 24px;
          padding: 40px;
          box-shadow: 0 10px 40px rgba(0,0,0,0.08);
          margin-bottom: 80px;
        }

        .tab-navigation {
          display: flex;
          gap: 8px;
          border-bottom: 2px solid #e9ecef;
          margin-bottom: 32px;
        }

        .tab-btn {
          padding: 16px 32px;
          border: none;
          background: transparent;
          cursor: pointer;
          font-weight: 600;
          font-size: 16px;
          color: #6c757d;
          border-bottom: 3px solid transparent;
          transition: all 0.3s;
          margin-bottom: -2px;
          white-space: nowrap;
        }

        .tab-btn:hover {
          color: #004d1f;
        }

        .tab-btn.active {
          color: #004d1f;
          border-bottom-color: #004d1f;
        }

        .tab-content {
          color: #495057;
          line-height: 1.8;
        }

        /* Info Table */
        .info-table {
          width: 100%;
          border-collapse: separate;
          border-spacing: 0;
          border-radius: 12px;
          overflow: hidden;
        }

        .info-table th,
        .info-table td {
          padding: 16px 20px;
          text-align: left;
          border-bottom: 1px solid #e9ecef;
        }

        .info-table th {
          background: #f8f9fa;
          font-weight: 700;
          color: #212529;
          width: 30%;
        }

        .info-table td {
          color: #495057;
        }

        .info-table tr:last-child th,
        .info-table tr:last-child td {
          border-bottom: none;
        }

        /* ===================================
          RESPONSIVE STYLES - TABLET
          =================================== */
        @media (max-width: 968px) {
          .modern-product-container {
            grid-template-columns: 1fr;
            gap: 30px;
            margin-bottom: 50px;
          }
          
          .product-breadcrumb {
            font-size: 13px;
            gap: 6px;
            margin-bottom: 25px;
          }
        }

        @media (max-width: 768px) {
          .modern-product-page {
            padding: 15px 0;
          }

          /* Product Info */
          .product-info {
            padding: 30px 24px;
            border-radius: 20px;
          }

          .product-title {
            font-size: 28px;
          }

          /* Price */
          .current-price {
            font-size: 36px;
          }

          .original-price {
            font-size: 20px;
          }

          .price-section {
            padding: 20px;
          }

          /* Buttons */
          .primary-btn {
            padding: 16px 28px;
            font-size: 15px;
          }

          .contact-buttons {
            grid-template-columns: 1fr;
            gap: 10px;
          }

          .contact-btn {
            padding: 14px;
          }

          /* Tabs */
          .tabs-section {
            padding: 30px 24px;
            border-radius: 20px;
            margin-bottom: 50px;
          }

          .tab-navigation {
            overflow-x: auto;
            -webkit-overflow-scrolling: touch;
            scrollbar-width: none;
            -ms-overflow-style: none;
          }
          
          .tab-navigation::-webkit-scrollbar {
            display: none;
          }
          
          .tab-btn {
            padding: 14px 28px;
            font-size: 15px;
          }

          .info-table th,
          .info-table td {
            padding: 14px 18px;
            font-size: 14px;
          }
          
          .info-table th {
            width: 38%;
          }
        }

        /* ===================================
          RESPONSIVE STYLES - MOBILE
          =================================== */
        @media (max-width: 640px) {
          .action-buttons {
            flex-direction: column;
            gap: 10px;
          }

          .primary-btn {
            width: 100%;
          }
        }

        @media (max-width: 480px) {
          .modern-product-page {
            padding: 10px 0;
          }

          /* Breadcrumb */
          .product-breadcrumb {
            font-size: 11px;
            gap: 5px;
            margin-bottom: 20px;
          }

          /* Gallery */
          .main-image-wrapper {
            border-radius: 20px;
            margin-bottom: 15px;
          }

          .thumbnail-grid {
            grid-template-columns: repeat(4, 1fr);
            gap: 8px;
          }

          .thumbnail {
            border-radius: 12px;
            border-width: 2px;
          }

          /* Badges */
          .discount-badge,
          .stock-badge {
            font-size: 11px;
            padding: 6px 12px;
            top: 12px;
          }
          
          .discount-badge {
            right: 12px;
          }
          
          .stock-badge {
            left: 12px;
          }

          /* Product Info */
          .product-info {
            padding: 24px 20px;
            border-radius: 16px;
          }

          .product-title {
            font-size: 22px;
            margin-bottom: 12px;
          }

          .category-links {
            font-size: 12px;
            gap: 6px;
          }

          .category-links a {
            padding: 3px 10px;
          }

          .product-description {
            font-size: 14px;
            margin-bottom: 24px;
          }

          /* Price */
          .price-section {
            padding: 18px 16px;
            margin-bottom: 24px;
            border-radius: 12px;
          }

          .price-row {
            gap: 12px;
          }

          .current-price {
            font-size: 32px;
          }

          .original-price {
            font-size: 18px;
          }

          .save-amount {
            font-size: 13px;
          }

          /* Size Selector */
          .size-selector {
            margin-bottom: 24px;
          }

          .size-label {
            font-size: 15px;
            margin-bottom: 10px;
          }

          .size-grid {
            gap: 8px;
          }
          
          .size-btn {
            padding: 10px 20px;
            font-size: 14px;
            border-radius: 10px;
          }

          /* Quantity */
          .quantity-section {
            flex-direction: column;
            align-items: flex-start;
            gap: 12px;
            margin-bottom: 20px;
          }

          .quantity-label {
            font-size: 15px;
          }

          .quantity-btn {
            width: 40px;
            height: 40px;
            font-size: 18px;
          }

          .quantity-display {
            min-width: 50px;
            font-size: 16px;
          }

          /* Buttons */
          .action-buttons {
            margin-bottom: 24px;
          }

          .primary-btn {
            padding: 14px 24px;
            font-size: 14px;
            border-radius: 10px;
          }

          /* Contact */
          .contact-section {
            padding-top: 20px;
          }

          .contact-title {
            font-size: 15px;
            margin-bottom: 10px;
          }

          .contact-btn {
            font-size: 15px;
            padding: 12px 10px;
            border-radius: 8px;
          }

          /* Tabs */
          .tabs-section {
            padding: 24px 18px;
            border-radius: 16px;
            margin-bottom: 40px;
          }

          .tab-navigation {
            gap: 6px;
            margin-bottom: 24px;
          }

          .tab-btn {
            padding: 12px 20px;
            font-size: 14px;
            border-radius: 8px 8px 0 0;
          }

          .tab-content {
            font-size: 14px;
          }

          /* Info Table */
          .info-table {
            font-size: 13px;
            border-radius: 10px;
          }
          
          .info-table th,
          .info-table td {
            padding: 12px 14px;
          }
          
          .info-table th {
            width: 42%;
            font-size: 13px;
          }

          .info-table td {
            font-size: 13px;
          }
        }

        /* ===================================
          RESPONSIVE STYLES - EXTRA SMALL
          =================================== */
        @media (max-width: 375px) {
          .product-title {
            font-size: 20px;
          }

          .current-price {
            font-size: 28px;
          }

          .original-price {
            font-size: 16px;
          }

          .product-info {
            padding: 20px 16px;
          }

          .tabs-section {
            padding: 20px 16px;
          }

          .tab-btn {
            padding: 10px 16px;
            font-size: 13px;
          }

          .info-table th,
          .info-table td {
            padding: 10px 12px;
            font-size: 12px;
          }

          .contact-btn {
            font-size: 14px;
            padding: 10px 8px;
          }
        }

        /* ===================================
          RESPONSIVE STYLES - LARGE DESKTOP
          =================================== */
        @media (min-width: 1400px) {
          .modern-product-container {
            gap: 80px;
          }

          .product-info {
            padding: 50px;
          }

          .tabs-section {
            padding: 50px;
          }
        }
      


       /* Reviews Section Styles start  */
        .reviews-container {
          max-width: 100%;
        }

        .reviews-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          margin-top: 20px;
        }

        .reviews-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 20px;
          margin-bottom: 32px;
          padding-bottom: 24px;
          border-bottom: 2px solid #e9ecef;
        }

        .rating-summary {
          display: flex;
          flex-direction: column;
          align-items: center;
          padding: 24px;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          border-radius: 16px;
          min-width: 160px;
          box-shadow: 0 4px 15px rgba(0,0,0,0.05);
        }

        .average-rating {
          font-size: 48px;
          font-weight: 900;
          color: #212529;
          line-height: 1;
          margin-bottom: 8px;
        }

        .rating-stars {
          display: flex;
          gap: 4px;
          margin-bottom: 8px;
        }

        .star {
          color: #ffc107;
          font-size: 20px;
        }

        .star.empty {
          color: #dee2e6;
        }

        .total-reviews {
          font-size: 14px;
          color: #6c757d;
          font-weight: 600;
        }

        .review-form-container {
          background: linear-gradient(135deg, #ffffff 0%, #f8f9fa 100%);
          border-radius: 16px;
          padding: 32px;
          border: 1px solid #e9ecef;
          box-shadow: 0 8px 25px rgba(0,0,0,0.08);
          height: fit-content;
          position: sticky;
          top: 20px;
        }

        .review-form-container h3 {
          font-size: 24px;
          font-weight: 700;
          color: #212529;
          margin-bottom: 24px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .review-form-container h3 i {
          color: #004d1f;
        }

        .user-info-badge {
          background: linear-gradient(135deg, #004d1f, #00802f);
          color: white;
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 12px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 5px;
          margin-bottom: 20px;
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-group label {
          display: block;
          font-weight: 600;
          color: #212529;
          margin-bottom: 8px;
          font-size: 15px;
          display: flex;
          align-items: center;
          gap: 5px;
        }

        .form-group label i {
          color: #004d1f;
          font-size: 14px;
        }

        .form-control {
          width: 100%;
          padding: 12px 16px;
          border: 2px solid #dee2e6;
          border-radius: 10px;
          font-size: 15px;
          transition: all 0.3s;
          background: white;
          font-family: inherit;
        }

        .form-control:focus {
          outline: none;
          border-color: #004d1f;
          box-shadow: 0 0 0 3px rgba(0, 77, 31, 0.1);
        }

        textarea.form-control {
          resize: vertical;
          min-height: 120px;
          font-family: inherit;
        }

        .rating-input {
          display: flex;
          gap: 8px;
          flex-direction: row-reverse;
          justify-content: flex-end;
        }

        .rating-input input {
          display: none;
        }

        .rating-input label {
          cursor: pointer;
          font-size: 32px;
          color: #dee2e6;
          transition: all 0.2s;
          margin-bottom: 0;
          line-height: 1;
        }

        .rating-input input:checked ~ label,
        .rating-input label:hover,
        .rating-input label:hover ~ label {
          color: #ffc107;
        }

        .submit-review-btn {
          background: linear-gradient(135deg, #000000ff, #333333ff);
          color: white;
          padding: 14px 32px;
          border: none;
          border-radius: 10px;
          font-weight: 700;
          font-size: 16px;
          cursor: pointer;
          transition: all 0.3s;
          width: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 8px;
        }

        .submit-review-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 8px 20px rgba(0, 0, 0, 0.2);
          background: linear-gradient(135deg, #333333ff, #000000ff);
        }

        .submit-review-btn:disabled {
          opacity: 0.6;
          cursor: not-allowed;
        }

        .reviews-list-container {
          background: white;
          border-radius: 16px;
          padding: 32px;
          border: 1px solid #e9ecef;
          box-shadow: 0 8px 25px rgba(0,0,0,0.08);
          height: fit-content;
        }

        .reviews-list-container h3 {
          font-size: 24px;
          font-weight: 700;
          color: #212529;
          margin-bottom: 24px;
          display: flex;
          align-items: center;
          gap: 10px;
        }

        .reviews-list-container h3 i {
          color: #004d1f;
        }

        .reviews-list {
          display: flex;
          flex-direction: column;
          gap: 20px;
          max-height: 600px;
          overflow-y: auto;
          padding-right: 10px;
        }

        /* Custom scrollbar for reviews list */
        .reviews-list::-webkit-scrollbar {
          width: 6px;
        }

        .reviews-list::-webkit-scrollbar-track {
          background: #f1f1f1;
          border-radius: 10px;
        }

        .reviews-list::-webkit-scrollbar-thumb {
          background: #c1c1c1;
          border-radius: 10px;
        }

        .reviews-list::-webkit-scrollbar-thumb:hover {
          background: #a1a1a1;
        }

        .review-item {
          background: #f8f9fa;
          border: 1px solid #e9ecef;
          border-radius: 12px;
          padding: 20px;
          transition: all 0.3s;
        }

        .review-item:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 15px rgba(0, 0, 0, 0.1);
          border-color: #dee2e6;
        }

        .review-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 12px;
          flex-wrap: wrap;
          gap: 12px;
        }

        .reviewer-info {
          display: flex;
          align-items: center;
          gap: 12px;
        }

        .reviewer-avatar {
          width: 51px;
          height: 48px;
          border-radius: 50%;
          background: linear-gradient(135deg, #004d1f, #00802f);
          color: white;
          display: flex;
          align-items: center;
          justify-content: center;
          font-weight: 700;
          font-size: 18px;
          flex-shrink: 0;
          box-shadow: 0 4px 8px rgba(0, 77, 31, 0.2);
        }

        .reviewer-details h4 {
          font-size: 16px;
          font-weight: 700;
          color: #212529;
          margin: 0 0 4px 0;
        }

        .review-date {
          font-size: 13px;
          color: #6c757d;
          display: block;
        }

        .review-rating {
          display: flex;
          gap: 4px;
          flex-shrink: 0;
        }

        .review-comment {
          color: #495057;
          line-height: 1.7;
          font-size: 15px;
          padding: 12px 0 0 0;
          border-top: 1px solid #e9ecef;
          margin-top: 12px;
        }

        .no-reviews {
          text-align: center;
          padding: 60px 20px;
          color: #6c757d;
          background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
          border-radius: 16px;
          border: 2px dashed #dee2e6;
        }

        .no-reviews i {
          font-size: 64px;
          color: #dee2e6;
          margin-bottom: 16px;
        }

        .no-reviews h3 {
          font-size: 20px;
          font-weight: 600;
          color: #495057;
          margin-bottom: 8px;
        }

        .no-reviews p {
          font-size: 15px;
          max-width: 400px;
          margin: 0 auto;
        }

        /* Responsive styles for reviews section */
        @media (max-width: 992px) {
          .reviews-content {
            grid-template-columns: 1fr;
            gap: 30px;
          }
          
          .review-form-container {
            position: static;
          }
          
          .reviews-header {
            flex-direction: column;
            align-items: stretch;
          }
          
          .rating-summary {
            width: 100%;
          }
        }

        @media (max-width: 768px) {
          .review-form-container,
          .reviews-list-container {
            padding: 24px;
          }
          
          .review-form-container h3,
          .reviews-list-container h3 {
            font-size: 20px;
          }
          
          .reviews-list {
            max-height: 500px;
          }
        }

        @media (max-width: 480px) {
          .review-form-container,
          .reviews-list-container {
            padding: 20px 16px;
          }
          
          .review-form-container h3,
          .reviews-list-container h3 {
            font-size: 18px;
          }
          
          .form-control {
            padding: 10px 14px;
            font-size: 14px;
          }
          
          .rating-input label {
            font-size: 28px;
          }
          
          .review-item {
            padding: 16px;
          }
          
          .reviewer-avatar {
            width: 40px;
            height: 40px;
            font-size: 16px;
          }
          
          .reviewer-details h4 {
            font-size: 15px;
          }
          
          .review-date {
            font-size: 12px;
          }
          
          .review-comment {
            font-size: 14px;
          }
          
          .average-rating {
            font-size: 40px;
          }
          
          .rating-stars .star {
            font-size: 18px;
          }
        } 

        /* ... (Keep all other responsive styles as they were) ... */
      `}</style>
      <section className="modern-product-page">
        <div className="container">
   


          {/* Breadcrumb */}
          <div className="product-breadcrumb">
            <Link to="/">{t("Home")}</Link>
            <span>/</span>
            <Link to={`/category/${category_slug}`}>{category}</Link>
            <span>/</span>
            <Link to={`/sub-category/${sub_category_slug}`}>{sub_category}</Link>
            <span>/</span>
            <span>{title}</span>
          </div>

          <div className="modern-product-container">
            {/* Product Gallery */}
            <div className="product-gallery">
              <div className="main-image-wrapper" ref={containerRef}>
                {discountPercent > 0 && (
                  <div className="discount-badge">-{discountPercent}%</div>
                )}
                
                {!mainImgLoaded && (
                  <Skeleton
                    variant="rectangular"
                    width="100%"
                    height="100%"
                    sx={{ position: "absolute", top: 0, left: 0 }}
                    animation="wave"
                  />
                )}
                <img
                  ref={imgRef}
                  className="img-zoom"
                  src={mainImage}
                  alt="Product"
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseLeave}
                  style={{ display: mainImgLoaded ? "block" : "none" }}
                  onLoad={() => setMainImgLoaded(true)}
                />
              </div>

              <div className="thumbnail-grid">
                {product &&
                  [product.img, product.img2, product.img3, product.img4]
                    .filter(Boolean)
                    .map((thumb, i) => (
                      <div
                        key={i}
                        className={`thumbnail ${mainImage === thumb ? 'active' : ''}`}
                        onClick={() => setMainImage(thumb)}
                      >
                        <img src={thumb} alt={`Thumbnail ${i + 1}`} />
                      </div>
                    ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="product-info">
              {isProductLoading ? (
                <>
                  <Skeleton variant="text" width="80%" height={50} />
                  <Skeleton variant="text" width="60%" height={30} />
                  <Skeleton variant="rectangular" width="100%" height={100} sx={{ mt: 2 }} />
                </>
              ) : (
                <>
                  <h1 className="product-title">{title}</h1>

                  <div className="d-flex gap-2">
                    <p 
                      style={{borderRight: '1px solid #ccc', paddingRight: '15px'}}
                    >
                      <b>{t("Availability")} :</b>

                      <span
                        className="p-1 px-2 mx-1 rounded"
                        style={{
                          backgroundColor: Number(avilable_stock) > 0 ? '#dcfce7' : '#fee2e2',
                          color: Number(avilable_stock) > 0 ? '#29a34a' : '#dc2626',
                        }}
                      >
                        {Number(avilable_stock) > 0 ? t('In Stock') : t('Out of Stock')}
                      </span>
                    </p>
                    <p><b>{t("SKU")}:</b> {product_code}</p>
                  </div>

                  <div className="d-flex gap-2 mt-3">
                    <b>{t("Category")}: </b>
                    <Link to={`/category/${category_slug}`}>{category}</Link>
                    <span>/</span>
                    <Link to={`/sub-category/${sub_category_slug}`}>{sub_category}</Link>
                  </div>

                  <div className="product-description my-4 py-3" dangerouslySetInnerHTML={{ __html: short_description }} />

                  <div className="price-section">
                    <div className="price-row">
                      <div className="current-price">৳ {selling_price}</div>
                      {regular_price > selling_price && (
                        <div className="original-price">৳ {regular_price}</div>
                      )}
                    </div>
                    {regular_price > selling_price && (
                      <div className="save-amount">
                        {t("You save")} ৳ {regular_price - selling_price} ({discountPercent}% {t("OFF")})
                      </div>
                    )}
                  </div>

                  {productSizes.length > 0 && (
                    <div className="size-selector">
                      <label className="size-label">{t("Select Size")}:</label>
                      <div className="size-grid">
                        {productSizes.map((s) => (
                          <button
                            key={s.id}
                            className={`size-btn ${size === s.label ? 'active' : ''}`}
                            disabled={s.stock === 0}
                            onClick={() => setSize(s.label)}
                          >
                            {s.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="quantity-section">
                    <span className="quantity-label">{t("Quantity")}:</span>
                    <div className="quantity-control">
                      <button
                        className="quantity-btn"
                        onClick={() => setQuantity((q) => (q > 1 ? q - 1 : 1))}
                      >
                        −
                      </button>
                      <div className="quantity-display">{quantity}</div>
                      <button
                        className="quantity-btn"
                        onClick={() => setQuantity((q) => q + 1)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  <div className="action-buttons">
                    <button
                      className="primary-btn add-to-cart-btn rounded-pill text-white"
                      style={{background: 'linear-gradient(135deg, #000000ff, #505050ff'}}
                      onClick={() => {
                        if (productSizes.length > 0 && size === "") {
                          Swal.fire({
                            icon: "warning",
                            title: t("Select a Size"),
                            text: t("Please select a size before adding to cart."),
                          });
                        } else {
                          addToCart({ ...product, size, quantity });
                        }
                      }}
                      disabled={Number(avilable_stock) === 0}
                    >
                      <i className="ri-shopping-cart-2-line"></i>
                      {t("Add to Cart")}
                    </button>

                    <button
                      className="primary-btn buy-now-btn rounded-pill"
                      onClick={() => {
                        if (productSizes.length > 0 && size === "") {
                          Swal.fire({
                            icon: "warning",
                            title: t("Select a Size"),
                            text: t("Please select a size before ordering."),
                          });
                        } else {
                          orderNow({ ...product, size, quantity });
                        }
                      }}
                      disabled={Number(avilable_stock) === 0}
                    >
                      <i className="ri-shopping-bag-line"></i>
                      {t("Buy Now")}
                    </button>
                  </div>

                  <div className="contact-section">
                    <div className="contact-title">{t("Need Help? Contact Us")}:</div>
                    <div className="contact-buttons">
                      <button
                        className="contact-btn phone"
                        onClick={() => callBDNumber(`${webInfo?.wp_api_num}`)}
                      >
                        <i className="ri-phone-line"></i>
                        {t("Call")}
                      </button>
                      <button
                        className="contact-btn whatsapp"
                        onClick={() => goToWhatsApp(`${webInfo?.wp_api_num}`)}
                      >
                        <i className="ri-whatsapp-line"></i>
                        WhatsApp
                      </button>
                      <button
                        className="contact-btn messenger"
                        onClick={() => goToMessenger(`${webInfo?.messenger_username}`)}
                      >
                        <i className="ri-messenger-line"></i>
                        Messenger
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Tabs Section */}
          <div className="tabs-section">
            <div className="tab-navigation">
              <button
                className={`tab-btn ${activeTab === 'description' ? 'active' : ''}`}
                onClick={() => setActiveTab('description')}
              >
                {t("Description")}
              </button>
              <button
                className={`tab-btn ${activeTab === 'info' ? 'active' : ''}`}
                onClick={() => setActiveTab('info')}
              >
                {t("Additional Information")}
              </button>
              <button
                className={`tab-btn ${activeTab === 'reviews' ? 'active' : ''}`}
                onClick={() => setActiveTab('reviews')}
              >
                {t("Reviews")} ({filteredReviews.length})
              </button>
            </div>

            <div className="tab-content">
              {activeTab === 'description' ? (
                <div dangerouslySetInnerHTML={{ __html: long_description }} />
              ) : activeTab === 'info' ? (
                <table className="info-table">
                  <tbody>
                    <tr>
                      <th>{t("Regular Price")}</th>
                      <td>৳ {regular_price}</td>
                    </tr>
                    <tr>
                      <th>{t("Selling Price")}</th>
                      <td>৳ {selling_price}</td>
                    </tr>
                    <tr>
                      <th>{t("Available Stock")}</th>
                      <td>{avilable_stock}</td>
                    </tr>
                    <tr>
                      <th>{t("Main Category")}</th>
                      <td>{category}</td>
                    </tr>
                    <tr>
                      <th>{t("Sub Category")}</th>
                      <td>{sub_category}</td>
                    </tr>
                    <tr>
                      <th>{t("SKU")}</th>
                      <td>{product_code}</td>
                    </tr>
                  </tbody>
                </table>
              ) : activeTab === 'reviews' ? (
                <div className="reviews-container">
                  <div className="reviews-content">
                    {/* Review Form */}
                    <div className="review-form-container">
                      <h3><i className="ri-edit-2-line"></i> {t("Write a Review")}</h3>
                      
                      {!productId ? (
                        <div className="alert alert-warning">
                          <i className="ri-alert-line me-2"></i>
                          {t("Product not loaded yet. Please wait...")}
                        </div>
                      ) : user && user.id && parseInt(user.id) !== 0 ? (
                        <>
                          <div className="user-info-badge">
                            <i className="ri-user-line"></i>
                            {t("User ID")}: {user.id}
                          </div>

                          {hasUserReviewed && (
                            <div className="alert alert-info mb-3 p-2">
                              <i className="ri-information-line me-2"></i>
                              {t("You've already reviewed this product.")}
                            </div>
                          )}

                          <form onSubmit={handleReviewSubmit}>
                            <div className="form-group">
                              <label><i className="ri-star-line"></i> {t("Your Rating")} *</label>
                              <div className="rating-input">
                                {[5, 4, 3, 2, 1].map((star) => (
                                  <React.Fragment key={star}>
                                    <input
                                      type="radio"
                                      id={`star${star}`}
                                      name="rating"
                                      value={star}
                                      checked={reviewForm.rating === star}
                                      onChange={(e) => setReviewForm({ ...reviewForm, rating: Number(e.target.value) })}
                                      disabled={submitting}
                                    />
                                    <label htmlFor={`star${star}`}>★</label>
                                  </React.Fragment>
                                ))}
                              </div>
                            </div>

                            <div className="form-group">
                              <label><i className="ri-chat-3-line"></i> {t("Your Review")} *</label>
                              <textarea
                                className="form-control"
                                value={reviewForm.comment}
                                onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
                                placeholder={t("Share your experience with this product...")}
                                required
                                rows={4}
                                disabled={submitting}
                              />
                            </div>

                            <button 
                              type="submit" 
                              className="submit-review-btn"
                              disabled={submitting || !productId}
                            >
                              <i className={submitting ? "ri-loader-4-line animate-spin" : "ri-send-plane-line"}></i>
                              {submitting ? t('Submitting...') : t('Submit Review')}
                            </button>

                            {submitError && (
                              <div className="alert alert-danger mt-3 mb-0 p-2">
                                <i className="ri-error-warning-line me-2"></i>
                                {submitError}
                              </div>
                            )}
                          </form>
                        </>
                      ) : (
                        <div className="alert alert-danger">
                          <i className="ri-alert-line me-2"></i>
                          {t("Please refresh the page to get a valid User ID.")}
                        </div>
                      )}
                    </div>

                    {/* Reviews List */}
                    <div className="reviews-list-container">
                      <h3>
                        <i className="ri-chat-history-line"></i> 
                        {t("Customer Reviews")} ({filteredReviews.length})
                        {productId && ` ${t("for Product")} #${productId}`}
                      </h3>
                      
                      {/* Rating summary */}
                      <div className="rating-summary">
                        <div className="average-rating">
                          {filteredReviews.length > 0 
                            ? (filteredReviews.reduce((sum, r) => sum + (r.ratings || 0), 0) / filteredReviews.length).toFixed(1)
                            : '0.0'
                          }
                        </div>
                        <div className="rating-stars">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <span 
                              key={star} 
                              className={`star ${star <= Math.round(
                                filteredReviews.length > 0 
                                  ? filteredReviews.reduce((sum, r) => sum + (r.ratings || 0), 0) / filteredReviews.length
                                  : 0
                              ) ? '' : 'empty'}`}
                            >
                              ★
                            </span>
                          ))}
                        </div>
                        <div className="total-reviews">
                          {t("Based on")} {filteredReviews.length} {filteredReviews.length === 1 ? t('review') : t('reviews')}
                        </div>
                      </div>

                      {!productId ? (
                        <div className="alert alert-warning">
                          <i className="ri-alert-line me-2"></i>
                          {t("Loading product information...")}
                        </div>
                      ) : reviewsLoading ? (
                        <div className="text-center py-4">
                          <div className="spinner-border text-primary" role="status">
                            <span className="visually-hidden">{t("Loading reviews...")}</span>
                          </div>
                        </div>
                      ) : fetchError ? (
                        <div className="alert alert-danger">
                          <i className="ri-error-warning-line me-2"></i>
                          {fetchError}
                        </div>
                      ) : filteredReviews.length > 0 ? (
                        <div className="reviews-list">
                          {filteredReviews.map((review) => (
                            <div key={review.id} className="review-item">
                              <div className="review-header">
                                <div className="reviewer-info">
                                  <div className="reviewer-avatar">
                                    {getUserInitials(review.user_name)}
                                  </div>
                                  <div className="reviewer-details">
                                    <h4>{review.user_name}</h4>
                                    <span className="review-date">{formatDate(review.created_at)}</span>
                                  </div>
                                </div>
                                <div className="review-rating">
                                  {[1, 2, 3, 4, 5].map((star) => (
                                    <span 
                                      key={star} 
                                      className={`star ${star <= (review.ratings || 0) ? '' : 'empty'}`}
                                    >
                                      ★
                                    </span>
                                  ))}
                                </div>
                              </div>
                              <div className="review-comment">{review.review_text}</div>
                              
                              {user && review.user_id && parseInt(review.user_id) === parseInt(user.id) && (
                                <div className="text-end mt-2">
                                  <small className="text-muted">
                                    <i className="ri-user-star-line me-1"></i>
                                    {t("Your review")}
                                  </small>
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="no-reviews">
                          <i className="ri-chat-3-line"></i>
                          <h3>{t("No reviews yet")}</h3>
                          <p>{t("Be the first to share your thoughts about this product!")}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <div className="container">
        <h1 className="text-center">{t("Related Products")}</h1>
        <div className="pb-5">
          <Swiper
            modules={[Navigation, Pagination, Autoplay]}
            spaceBetween={10}
            slidesPerView={5}
            navigation
            pagination={{ clickable: true }}
            autoplay={{
              delay: 2500,
              disableOnInteraction: false,
            }}
            loop={true}
            breakpoints={{
              1700: { slidesPerView: 5 }, 
              1290: { slidesPerView: 4 },
              900: { slidesPerView: 4 },
              600: { slidesPerView: 3 },
              0: { slidesPerView: 2 },
            }}
          >
            {products
              .filter(
                (p) =>
                  p.product_slug !== slug &&
                  (p.category_slug === category_slug || p.sub_category_slug === sub_category_slug)
              )
              .map((p, index) => (
                <SwiperSlide key={index}>
                  <div style={{ margin: "50px 0" }}>
                    <ProductCard product={p} />
                  </div>
                </SwiperSlide>
              ))}
          </Swiper>
        </div>
      </div>
      <br />
      <Footer />
    </>
  );
}

export default Product;
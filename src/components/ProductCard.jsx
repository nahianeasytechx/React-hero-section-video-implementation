import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../CartContext";
import { useWishlist } from "../WishlistContext";
import useSizes from '../data/useSizes';
import useColors from '../data/useColors';
import SizeModal from "./SizeModal";
import Swal from "sweetalert2";
import Skeleton from '@mui/material/Skeleton';
import { Heart, X, ShoppingCart, Eye } from 'lucide-react';

function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { addToWishlist } = useWishlist();

  const { sizes } = useSizes();
  const { colors } = useColors();

  // Image loading state
  const [imgLoaded, setImgLoaded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  // State for modal
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleGoToProduct = (link) => navigate(link);

  // Get sizes for product
  const productSizes =
    sizes.find((s) => s.product_slug === product.product_slug)?.sizes || [];

  const productColors =
    colors.find((c) => c.product_slug === product.product_slug)?.colors || [];

  const handleAddToCart = (e) => {
    e.stopPropagation();
    if (Number(product.avilable_stock) === 0) {
      Swal.fire({
        icon: "error",
        title: "Out of Stock",
        text: "This product is currently out of stock.",
      });
      return;
    }

    // If product has sizes or colors, show modal
    if (productSizes.length > 0 || productColors.length > 0) {
      setSelectedProduct(product);
      setModalOpen(true);
    } else {
      // No sizes/colors, add directly
      addToCart({ 
        ...product, 
        size: null, 
        color: null, 
        quantity: 1 
      });
    }
  };

  const handleAddToWishlist = (e) => {
    e.stopPropagation();
    addToWishlist(product);
  };

  const handleQuickView = (e) => {
    e.stopPropagation();
    handleGoToProduct(product.link);
  };

  // Handle when user completes selection in modal
  const handleSelectionComplete = (sizeLabel, colorObj) => {
    const colorName = colorObj ? String(colorObj.name).trim() : null;
    const colorHex = colorObj ? (colorObj.hex || colorObj.value || null) : null;

    const cartItem = {
      ...selectedProduct,
      size: sizeLabel || null,
      color: colorName,
      colorName: colorName,
      colorHex: colorHex,
      quantity: 1
    };

    console.log('Adding to cart:', cartItem);
    addToCart(cartItem);

    setModalOpen(false);
    setSelectedProduct(null);
  };

  return (
    <>
      <div className="product-card">
        <div 
          className="product-image-container"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {!imgLoaded && (
            <Skeleton
              variant="rectangular"
              width="100%"
              height={400}
              sx={{ position: "absolute", top: 0, left: 0, bgcolor: "grey.300" }}
              animation="wave"
            />
          )}
          <img
            onClick={() => handleGoToProduct(product.link)}
            src={product.img}
            className="product-image"
            alt={product.title}
            style={imgLoaded ? {} : { visibility: "hidden" }}
            onLoad={() => setImgLoaded(true)}
          />
          
          {/* Hover Icons */}
          <div className={`action-icons ${isHovered ? 'visible' : ''}`}>
            <button 
              className="icon-btn"
              onClick={handleAddToWishlist}
              title="Add to Wishlist"
            >
              <Heart size={20} />
            </button>
            <button 
              className="icon-btn"
              onClick={handleAddToCart}
              disabled={Number(product.avilable_stock) === 0}
              title="Add to Cart"
            >
              <ShoppingCart size={20} />
            </button>
            <button 
              className="icon-btn"
              onClick={handleQuickView}
              title="Quick View"
            >
              <Eye size={20} />
            </button>
          </div>
        </div>

        <div className="product-info">
          <h6
            className="product-title"
            onClick={() => handleGoToProduct(product.link)}
          >
            {product.title}
          </h6>
          
          <p className="product-subtitle">1 Color, Regular Fit</p>

          <div className="price-container">
            <span className="selling-price">Tk {product.selling_price}</span>
            {product.regular_price && product.regular_price !== product.selling_price && (
              <span className="regular-price">Tk {product.regular_price}</span>
            )}
          </div>
        </div>
      </div>

      <style>{`
        .product-card {
          position: relative;
          cursor: pointer;
          background: white;
          overflow: hidden;
        }

        .product-image-container {
          position: relative;
          width: 100%;
          overflow: hidden;
          background: #f5f5f5;
        }

        .product-image {
          width: 100%;
          height: auto;
          display: block;
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .product-image-container:hover .product-image {
          transform: scale(1.05);
        }

        .action-icons {
          position: absolute;
          top: 10px;
          right: 10px;
          display: flex;
          flex-direction: column;
          gap: 8px;
          opacity: 0;
          transform: translateX(20px);
          transition: all 0.3s ease;
        }

        .action-icons.visible {
          opacity: 1;
          transform: translateX(0);
        }
.category, .new-arrival h1{
font-size:28px;
}
        .icon-btn {
          width: 40px;
          height: 40px;
          background: rgba(255, 255, 255, 0.95);
          border: none;
          border-radius: 4px;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.2s ease;
          box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
        }

        .icon-btn:hover {
          background: white;
          transform: scale(1.1);
          box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        }

        .icon-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .icon-btn:disabled:hover {
          transform: none;
        }

        .icon-btn svg {
          color: #333;
          stroke-width: 1.5;
        }
.grid-container > div {
    margin: 4px;
}
        .product-info {
          padding: 16px 8px;
        }

        .product-title {
          font-size: 12px;
          font-weight: 400;
          color: #000;
          margin: 0 0 4px 0;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
          cursor: pointer;
          transition: color 0.2s ease;
        }

        .product-title:hover {
          color: #666;
        }

        .product-subtitle {
          font-size: 12px;
          color: #666;
          
        }

        .price-container {
          display: flex;
          align-items: center;
          gap: 8px;
        }

        .selling-price {
          font-size: 12px;
          font-weight: 400;
          color: #000;
        }

        .regular-price {
          font-size: 14px;
          color: #999;
          text-decoration: line-through;
        }

        @media (max-width: 768px) {
          .action-icons {
            opacity: 1;
            transform: translateX(0);
          }

          .icon-btn {
            width: 40px;
            height: 40px;
          }

          .icon-btn svg {
            width: 18px;
            height: 18px;
          }

          .product-info {
            padding: 12px 6px;
          }

          .product-title {
            font-size: 12px;
          }

          .product-subtitle {
            font-size: 11px;
          }

          .selling-price {
            font-size: 12px;
          }

          .regular-price {
            font-size: 12px;
          }
        }

        @media (max-width: 480px) {
          .icon-btn {
            width: 36px;
            height: 36px;
          }

          .icon-btn svg {
            width: 16px;
            height: 16px;
          }
        }
      `}</style>

      <SizeModal
        product={selectedProduct}
        open={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setSelectedProduct(null);
        }}
        onSelectionComplete={handleSelectionComplete}
        productSizes={productSizes}
        productColors={productColors}
      />
    </>
  );
}

export default ProductCard;
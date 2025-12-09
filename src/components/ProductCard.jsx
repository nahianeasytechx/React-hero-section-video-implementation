import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../CartContext";
import { useWishlist } from "../WishlistContext";
import useSizes from '../data/useSizes';
import useColors from '../data/useColors';
import SizeModal from "./SizeModal";
import Swal from "sweetalert2";
import Skeleton from '@mui/material/Skeleton';

function ProductCard({ product }) {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { addToWishlist } = useWishlist();

  const { sizes } = useSizes();
  const { colors } = useColors();

  // Image loading state
  const [imgLoaded, setImgLoaded] = useState(false);

  // State for modal
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleGoToProduct = (link) => navigate(link);

  // Get sizes for product
  const productSizes =
    sizes.find((s) => s.product_slug === product.product_slug)?.sizes || [];

  const productColors =
    colors.find((c) => c.product_slug === product.product_slug)?.colors || [];

  const handleAddToCart = () => {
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

  // Handle when user completes selection in modal
  const handleSelectionComplete = (sizeLabel, colorObj) => {
    // colorObj is either null or an object like { id, name, hex }
    const colorName = colorObj ? String(colorObj.name).trim() : null;
    const colorHex = colorObj ? (colorObj.hex || colorObj.value || null) : null;

    const cartItem = {
      ...selectedProduct,
      size: sizeLabel || null,
      color: colorName,      // legacy/simple field
      colorName: colorName,  // explicit field for clarity
      colorHex: colorHex,    // store hex for UI later
      quantity: 1
    };

    console.log('Adding to cart:', cartItem);
    addToCart(cartItem);

    setModalOpen(false);
    setSelectedProduct(null);
  };

  const handleOrderNow = () => {
    navigate(product.link);
  };

  return (
    <>
      <div className="card">
        <div style={{ position: "relative", width: "100%"}}>
          {!imgLoaded && (
            <Skeleton
              variant="rectangular"
              width="100%"
              height={220}
              sx={{ position: "absolute", top: 0, left: 0, borderRadius: 2, bgcolor: "grey.300" }}
              animation="wave"
            />
          )}
          <img
            onClick={() => handleGoToProduct(product.link)}
            src={product.img}
            className="card-img-top"
            alt={product.title}
            style={imgLoaded ? {} : { visibility: "hidden" }}
            onLoad={() => setImgLoaded(true)}
          />
        </div>

        <div className="card-body">
          <div className="d-flex justify-content-between align-items-center">
            <h6
              style={{
                fontWeight: "600",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                cursor: "pointer",
              }}
              onClick={() => handleGoToProduct(product.link)}
            >
              {product.title}
            </h6>

            <i
              style={{ border: '0', background: 'transparent', color: '#ff4d6d', fontSize: '18px' }}
              className="ri-heart-line"
              onClick={() => addToWishlist(product)}
            ></i>
          </div>

          <p
            onClick={() => handleGoToProduct(product.link)}
            style={{ cursor: "pointer" }}
          >
            {product.category}
          </p>

          <div className="price-inf d-flex justify-content-between price-row">
            <h6
             style={{ fontWeight: 800, fontSize: "1.05rem" }}
             onClick={() => handleGoToProduct(product.link)}>
              ৳ {product.selling_price}
            </h6>
            <h6
              style={{ textDecoration: "line-through", color: "#9ca3af", fontSize: ".9rem" }}
              className="price-old"
              onClick={() => handleGoToProduct(product.link)}
            >
              ৳ {product.regular_price}
            </h6>
          </div>

          <div className="d-flex gap-1 pt-1">
            <button
              className="btn btn-dark add-to-cart-btn py-2 mb-0"
              onClick={handleAddToCart}
              disabled={Number(product.avilable_stock) === 0}
            >
              <span className="cart-buy-text">{t("Add to Cart ")}</span>
            </button>
            
            <button
              className="btn btn-dark add-to-cart-btn py-2 mb-0"
              onClick={handleOrderNow}
              style={{backgroundColor: "#ce4420"}}
              disabled={Number(product.avilable_stock) === 0}
            >
              <span className="cart-buy-text">Buy Now </span>
            </button>
          </div>
        </div>
      </div>

      <style>{`
          @media (min-width: 601px) and (max-width: 790px) {
            .container {
              padding-left: 10px !important;
              padding-right: 10px !important;
            }
          }

          @media only screen and (max-width: 500px) {
            .card-body .btn span {
                font-weight: 400 !important;
            }
          }

          @media only screen and (max-width: 780px) {
            .card-body {
              padding: 10px !important;
            }
          }
          .cart-buy-text {
              font-size: 13px;
          }

          @media (min-width: 1001px) and (max-width: 1024px) {
            .cart-buy-text {
              font-size: 12px;
            }
          }
          
          @media (min-width: 701px) and (max-width: 724px) {
            .cart-buy-text {
              font-size: 12px;
            }
          }

          @media (min-width: 601px) and (max-width: 630px) {
            .cart-buy-text {
              font-size: 12px;
            }
          }

          @media only screen and (max-width: 393px) {
            .cart-buy-text {
              font-size: 12px;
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
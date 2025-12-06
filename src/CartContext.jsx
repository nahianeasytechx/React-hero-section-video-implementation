// CartProvider (only show updated/added functions and parts)
import { createContext, useContext, useState, useEffect } from "react";
import Swal from "sweetalert2";
import { dataLayerPush } from "./assets/js/main";

const CartContext = createContext();
export function useCart() { return useContext(CartContext); }

export function CartProvider({ children }) {
  const [carts, setCarts] = useState([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const [cartCount, setCartCount] = useState(0);

  let inside_delivery_charge = 80;
  const [shippingCharge, setShippingCharge] = useState(inside_delivery_charge);
  const finalPrice = totalPrice + shippingCharge;

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cartData")) || [];
    setCarts(savedCart);
  }, []);

  useEffect(() => {
    localStorage.setItem("cartData", JSON.stringify(carts));

    setTotalPrice(
      carts.reduce((sum, item) => sum + parseInt(item.price) * item.quantity, 0)
    );

    setCartCount(carts.length);
  }, [carts]);

  // helper to get normalized color name for comparisons
  const normColorName = (c) => {
    if (!c) return null;
    // c might be an object { name, hex } or a string
    const name = typeof c === "string" ? c : (c.name || c.color || c.colorName || "");
    return String(name).trim().toLowerCase();
  };

  // Add to Cart
  const addToCart = (product, showAlert = true) => {
    let { id, img: image, title: name, selling_price: price } = product;
    let quantity = product.quantity || 1;

    // Accept color either as string or object; prefer explicit fields if present
    const colorNameRaw = product.colorName ?? product.color ?? null;
    const colorHex = product.colorHex ?? (product.color && product.color.hex) ?? null;
    const colorName = colorNameRaw ? String(colorNameRaw).trim() : null;
    const size = product.size || null;

    let category = product.category || "";
    let sub_category = product.sub_category || "";

    console.log('Adding to cart - Size:', size, 'Color:', colorName, 'ColorHex:', colorHex);

    // Check if exact combination already exists
    const exists = carts.some((p) => {
      const sizeMatch = (p.size || null) === (size || null);
      // use normalized names for color comparison; fallback if stored colorName not present
      const storedColorNormalized = normColorName(p.colorName ?? p.color);
      const incomingColorNormalized = normColorName(colorName);
      const colorMatch = (storedColorNormalized === incomingColorNormalized);
      return p.id === id && sizeMatch && colorMatch;
    });

    if (exists) {
      Swal.fire({
        icon: "info",
        title: "Already in Cart",
        text: `${name} with this combination is already in your cart.`,
        timer: 1500,
        showConfirmButton: false,
      });
      return;
    }

    const newCartItem = {
      id,
      image,
      name,
      price,
      quantity,
      size,
      color: colorName,           // legacy simple field
      colorName: colorName,       // explicit name
      colorHex: colorHex,         // explicit hex
      category,
      sub_category,
    };

    console.log('New cart item:', newCartItem);

    const newCart = [...carts, newCartItem];
    setCarts(newCart);

    if (showAlert) {
      Swal.fire({
        icon: "success",
        title: "Added to Cart",
        text: `${name} has been added to your cart.`,
        timer: 1500,
        showConfirmButton: false,
      }).then(() => {
        const cartEl = document.querySelector('.cart');
        if (cartEl) cartEl.style.right = '0';
      });
    }

    dataLayerPush("add_to_cart", {
      code: id,
      name: name,
      price: price,
      quantity: quantity,
      category: category,
      subCategory: sub_category,
      variant: size || colorName || 'default'
    });
  };

  // Remove from Cart
  const removeCart = (id, size = null, color = null) => {
    const targetColorNorm = normColorName(color);
    const updated = carts.filter((item) => {
      const sizeMatch = (item.size || null) === (size || null);
      const itemColorNorm = normColorName(item.colorName ?? item.color);
      const colorMatch = itemColorNorm === targetColorNorm;
      // keep item if it does NOT match the removal criteria
      return !(item.id === id && sizeMatch && colorMatch);
    });
    setCarts(updated);
  };

  const incrementQuantity = (id, size = null, color = null) => {
    const targetColorNorm = normColorName(color);
    setCarts((prev) =>
      prev.map((item) => {
        const sizeMatch = (item.size || null) === (size || null);
        const itemColorNorm = normColorName(item.colorName ?? item.color);
        const colorMatch = itemColorNorm === targetColorNorm;
        if (item.id === id && sizeMatch && colorMatch) {
          return { ...item, quantity: item.quantity + 1 };
        }
        return item;
      })
    );
  };

  const decrementQuantity = (id, size = null, color = null) => {
    const targetColorNorm = normColorName(color);
    setCarts((prev) =>
      prev.map((item) => {
        const sizeMatch = (item.size || null) === (size || null);
        const itemColorNorm = normColorName(item.colorName ?? item.color);
        const colorMatch = itemColorNorm === targetColorNorm;
        if (item.id === id && sizeMatch && colorMatch && item.quantity > 1) {
          return { ...item, quantity: item.quantity - 1 };
        }
        return item;
      })
    );
  };

  const clearCart = () => {
    setCarts([]);
    localStorage.removeItem("cartData");
  };

  return (
    <CartContext.Provider
      value={{
        carts,
        totalPrice,
        shippingCharge,
        setShippingCharge,
        finalPrice,
        cartCount,
        addToCart,
        removeCart,
        incrementQuantity,
        decrementQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
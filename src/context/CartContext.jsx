import { createContext, useContext, useState, useEffect } from "react";
const CartContext = createContext(void 0);
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState(() => {
    const stored = localStorage.getItem("streetwear_cart");
    return stored ? JSON.parse(stored) : [];
  });
  const [wishlist, setWishlist] = useState(() => {
    const stored = localStorage.getItem("streetwear_wishlist");
    return stored ? JSON.parse(stored) : [];
  });
  useEffect(() => {
    localStorage.setItem("streetwear_cart", JSON.stringify(cartItems));
  }, [cartItems]);
  useEffect(() => {
    localStorage.setItem("streetwear_wishlist", JSON.stringify(wishlist));
  }, [wishlist]);
  const addToCart = (product, size, color, quantity = 1) => {
    setCartItems((prevItems) => {
      const existingIndex = prevItems.findIndex(
        (item) => item.product.id === product.id && item.selectedSize === size && item.selectedColor.hex === color.hex
      );
      if (existingIndex > -1) {
        const newItems = [...prevItems];
        newItems[existingIndex].quantity += quantity;
        return newItems;
      }
      return [...prevItems, { product, quantity, selectedSize: size, selectedColor: color }];
    });
  };
  const removeFromCart = (productId, size, colorHex) => {
    setCartItems(
      (prevItems) => prevItems.filter(
        (item) => !(item.product.id === productId && item.selectedSize === size && item.selectedColor.hex === colorHex)
      )
    );
  };
  const updateQuantity = (productId, size, colorHex, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId, size, colorHex);
      return;
    }
    setCartItems(
      (prevItems) => prevItems.map(
        (item) => item.product.id === productId && item.selectedSize === size && item.selectedColor.hex === colorHex ? { ...item, quantity } : item
      )
    );
  };
  const toggleWishlist = (product) => {
    setWishlist((prevWishlist) => {
      const isAlreadyIn = prevWishlist.some((item) => item.id === product.id);
      if (isAlreadyIn) {
        return prevWishlist.filter((item) => item.id !== product.id);
      }
      return [...prevWishlist, product];
    });
  };
  const isInWishlist = (productId) => {
    return wishlist.some((item) => item.id === productId);
  };
  const clearCart = () => {
    setCartItems([]);
  };
  const cartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const cartTotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  return <CartContext.Provider
    value={{
      cartItems,
      wishlist,
      addToCart,
      removeFromCart,
      updateQuantity,
      toggleWishlist,
      isInWishlist,
      clearCart,
      cartCount,
      cartTotal
    }}
  >
      {children}
    </CartContext.Provider>;
}
export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}

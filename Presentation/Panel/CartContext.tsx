'use client';
const CartContext = React.createContext({
    propleGroupId : null,
  cartItems: [],
  addToCart: (item) => {},
  removeFromCart: (itemId) => {},
  clearCart: () => {},
});
export function CartProvider({ children }) {
  const [cartItems, setCartItems] = React.useState([]);
  const [propleGroupId, setPropleGroupId] = React.useState(null);
  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart: (item) => {
          setCartItems((prev) => [...prev, item]);
        },
        removeFromCart: (itemId) => {
          setCartItems((prev) => prev.filter((item) => item.id !== itemId));
        },
        clearCart: () => {
          setCartItems([]);
        },
        propleGroupId,
        setPropleGroupId,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}
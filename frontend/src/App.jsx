import {
  fetchProducts,
  fetchCarts,
  addToCart,
  removeFromCart,
  clearCart,
} from "./api";
import "./App.css";
import { useEffect, useState } from "react";

function App() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState({});

  useEffect(() => {
    getProducts();
    getCarts();
  }, []);

  async function getProducts() {
    const p = await fetchProducts();
    setProducts(p);
  }

  async function getCarts() {
    const c = await fetchCarts();
    setCart(c);
  }

  async function handleAdd(productID) {
    await addToCart(productID, 1);
    getCarts();
  }

  async function handleRemove(productID) {
    await removeFromCart(productID, 1);
    getCarts();
  }

  async function handleClear() {
    await clearCart();
    getCarts();
  }
  return (
    <>
      <div>
        <h1>Simple shopping cart</h1>
        <div>
          <h1>Products</h1>
          {products.map((product) => (
            <div
              key={product.id}
              style={{ border: "1px solid black", margin: 10 }}
            >
              <h3>{product.name}</h3>
              <p>Price: ${product.price}</p>
              <button onClick={() => handleAdd(product.id)}>Add to cart</button>
            </div>
          ))}
        </div>
        <div>
          <h1>Cart</h1>
          {Object.keys(cart).length === 0 && <p>Cart is empty</p>}
          {Object.entries(cart).map(([productId, quantity]) => {
            const product = products.find((p) => p.id === parseInt(productId));
            return (
              <div
                key={productId}
                style={{ border: "1px solid black", margin: 10 }}
              >
                <h3>{product.name}</h3>
                <p>Quantity: {quantity}</p>
                <button onClick={() => handleRemove(product.id)}>
                  Remove from cart
                </button>
              </div>
            );
          })}
          {Object.keys(cart).length > 0 && (
            <button onClick={handleClear}>Clear Cart</button>
          )}
        </div>
      </div>
    </>
  );
}

export default App;

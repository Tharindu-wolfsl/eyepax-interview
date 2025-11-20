const BASE = "http://localhost:4000";

export async function fetchProducts() {
  const response = await fetch(`${BASE}/products`);
  const data = await response.json();
  return data;
}

export async function fetchCart() {
  const response = await fetch(`${BASE}/cart`);
  const data = await response.json();
  return data;
}

export async function addToCart(productId, quantity) {
  const response = await fetch(`${BASE}/cart/add`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ productId, quantity }),
  });
  const data = await response.json();
  return data;
}

export async function removeFromCart(productId) {
  const response = await fetch(`${BASE}/cart/remove`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ productId }),
  });
  const data = await response.json();
  return data;
}

export async function clearCart() {
  const response = await fetch(`${BASE}/cart/clear`, {
    method: "POST",
  });
  const data = await response.json();
  return data;
}

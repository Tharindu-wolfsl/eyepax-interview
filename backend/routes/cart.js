const express = require("express");
const router = express.Router();

const cart = {};

router.get("/", (req, res) => {
  res.json(cart);
});

router.post("/add", (req, res) => {
  const { productId, quantity } = req.body;
  const id = String(productId);
  // delete cart[id];

  res.json({ success: true, cart });
});

router.post("/remove", (req, res) => {
  const { productId } = req.body;
  const id = String(productId);
  delete cart[id];

  res.json({ success: true, cart });
});

router.post("/clear", (req, res) => {
  for (const key in cart) {
    delete cart[key];
  }
  res.json({ success: true, cart });
});

module.exports = router;

const express = require("express");
const path = require("path");
const router = express.Router();
const products = require("../data/products.json");

router.get("/", (req, res) => {
  res.json(products);
});

module.exports = router;

const express = require("express");
const cors = require("cors");
const productRouter = require("./routes/products");
const cart = require("./routes/cart");

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

app.use("/products", productRouter);
app.use("/cart", cart);
app.get("/", (req, res) => {
  res.send("Welcome to the E-commerce API");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

module.exports = app;

const express = require("express");
const {
  addToCart,
  getCart,
  updateQuantity,
  removeFromCart
} = require("../Controllers/cartController");

const router = express.Router();

router.post("/add", addToCart);
router.get("/:userId", getCart);
router.put("/update", updateQuantity);
router.delete("/remove/:cartId", removeFromCart);

module.exports = router;

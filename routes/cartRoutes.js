const express = require("express");

const router = express.Router();

const {
    addToCart,
    updateCart,
    deleteCart
} = require("../controllers/cartControllers");

router.post("/cart", addToCart);

router.put("/cart/:id", updateCart);

router.delete("/cart/:id", deleteCart);

module.exports = router;
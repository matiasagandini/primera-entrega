const { Router } = require("express");
const CartManager = require("../managers/CartManager");

const router = Router();

// POST / → crear carrito
router.post("/", async (req, res) => {
  try {
    const newCart = await CartManager.create();
    res.status(201).json({ status: "success", data: newCart });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

// GET /:cid → listar productos del carrito
router.get("/:cid", async (req, res) => {
  try {
    const cid = Number(req.params.cid);
    const cart = await CartManager.getById(cid);
    res.json({ status: "success", data: cart.products });
  } catch (error) {
    res.status(404).json({ status: "error", message: error.message });
  }
});

// POST /:cid/product/:pid → agregar producto al carrito
router.post("/:cid/product/:pid", async (req, res) => {
  try {
    const cid = Number(req.params.cid);
    const pid = Number(req.params.pid);
    const updatedCart = await CartManager.addProduct(cid, pid);
    res.json({ status: "success", data: updatedCart });
  } catch (error) {
    res.status(404).json({ status: "error", message: error.message });
  }
});

module.exports = router;

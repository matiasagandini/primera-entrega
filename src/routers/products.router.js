const { Router } = require("express");
const ProductManager = require("../managers/ProductManager");

const router = Router();

// GET / → listar todos (con ?limit opcional)
router.get("/", async (req, res) => {
  try {
    const { limit } = req.query;
    const products = await ProductManager.getAll(limit);
    res.json({ status: "success", data: products });
  } catch (error) {
    res.status(500).json({ status: "error", message: error.message });
  }
});

// GET /:pid → traer producto por id
router.get("/:pid", async (req, res) => {
  try {
    const pid = Number(req.params.pid);
    const product = await ProductManager.getById(pid);
    res.json({ status: "success", data: product });
  } catch (error) {
    res.status(404).json({ status: "error", message: error.message });
  }
});

// POST / → crear producto
router.post("/", async (req, res) => {
  try {
    const newProduct = await ProductManager.create(req.body);
    res.status(201).json({ status: "success", data: newProduct });
  } catch (error) {
    res.status(400).json({ status: "error", message: error.message });
  }
});

// PUT /:pid → actualizar producto
router.put("/:pid", async (req, res) => {
  try {
    const pid = Number(req.params.pid);
    const updated = await ProductManager.update(pid, req.body);
    res.json({ status: "success", data: updated });
  } catch (error) {
    res.status(404).json({ status: "error", message: error.message });
  }
});

// DELETE /:pid → eliminar producto
router.delete("/:pid", async (req, res) => {
  try {
    const pid = Number(req.params.pid);
    const deleted = await ProductManager.remove(pid);
    res.json({ status: "success", data: deleted });
  } catch (error) {
    res.status(404).json({ status: "error", message: error.message });
  }
});

module.exports = router;

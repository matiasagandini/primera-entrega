const express = require("express");
const productsRouter = require("./routers/products.router");
const cartsRouter = require("./routers/carts.router");

const app = express();
const PORT = 8080;

// Middleware
app.use(express.json());

// Routers
app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);

// Servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

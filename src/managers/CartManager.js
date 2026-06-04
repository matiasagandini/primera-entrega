const fs = require("fs").promises;
const path = require("path");

const FILE_PATH = path.join(__dirname, "../../data/carrito.json");

const readFile = async () => {
  const data = await fs.readFile(FILE_PATH, "utf-8");
  return JSON.parse(data);
};

const writeFile = async (data) => {
  await fs.writeFile(FILE_PATH, JSON.stringify(data, null, 2));
};

const create = async () => {
  const carts = await readFile();
  const lastId = carts.length > 0 ? Math.max(...carts.map((c) => c.id)) : 0;
  const newCart = { id: lastId + 1, products: [] };
  carts.push(newCart);
  await writeFile(carts);
  return newCart;
};

const getById = async (cid) => {
  const carts = await readFile();
  const cart = carts.find((c) => c.id === cid);
  if (!cart) throw new Error(`Carrito con id ${cid} no encontrado`);
  return cart;
};

const addProduct = async (cid, pid) => {
  const carts = await readFile();
  const cartIndex = carts.findIndex((c) => c.id === cid);
  if (cartIndex === -1) throw new Error(`Carrito con id ${cid} no encontrado`);

  const cart = carts[cartIndex];
  const productIndex = cart.products.findIndex((p) => p.product === pid);

  if (productIndex !== -1) {
    cart.products[productIndex].quantity += 1;
  } else {
    cart.products.push({ product: pid, quantity: 1 });
  }

  await writeFile(carts);
  return cart;
};

module.exports = { create, getById, addProduct };

const fs = require("fs").promises;
const path = require("path");

const FILE_PATH = path.join(__dirname, "../../data/productos.json");

const leerArchivo = async () => {
  const data = await fs.readFile(FILE_PATH, "utf-8");
  return JSON.parse(data);
};

const escribirArchivo = async (data) => {
  await fs.writeFile(FILE_PATH, JSON.stringify(data, null, 2));
};

const getAll = async (limit) => {
  const prods = await leerArchivo();
  if (limit) return prods.slice(0, Number(limit));
  return prods;
};

const getById = async (pid) => {
  const prods = await leerArchivo();
  const prod = prods.find((p) => p.id === pid);
  if (!prod) throw new Error(`no se encontro el producto con id ${pid}`);
  return prod;
};

const create = async (data) => {
  const { title, description, code, price, status, stock, category, thumbnails } = data;

  if (!title || !description || !code || !price || stock === undefined || !category) {
    throw new Error("faltan campos");
  }

  const prods = await leerArchivo();

  const existe = prods.find((p) => p.code === code);
  if (existe) throw new Error(`ya existe ese code`);

  const ultimoId = prods.length > 0 ? Math.max(...prods.map((p) => p.id)) : 0;
  const nuevo = {
    id: ultimoId + 1,
    title,
    description,
    code,
    price,
    status: status !== undefined ? status : true,
    stock,
    category,
    thumbnails: thumbnails || [],
  };

  prods.push(nuevo);
  await escribirArchivo(prods);
  return nuevo;
};

const update = async (pid, data) => {
  const prods = await leerArchivo();
  const index = prods.findIndex((p) => p.id === pid);
  if (index === -1) throw new Error(`no se encontro el producto con id ${pid}`);

  const { id, ...resto } = data; 
  prods[index] = { ...prods[index], ...resto };

  await escribirArchivo(prods);
  return prods[index];
};

const remove = async (pid) => {
  const prods = await leerArchivo();
  const index = prods.findIndex((p) => p.id === pid);
  if (index === -1) throw new Error(`no se encontro el producto`);

  const [eliminado] = prods.splice(index, 1);
  await escribirArchivo(prods);
  return eliminado;
};

module.exports = { getAll, getById, create, update, remove };
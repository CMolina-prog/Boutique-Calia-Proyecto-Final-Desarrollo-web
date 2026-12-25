const base = db.getSiblingDB("boutique_calia");

const categorias = [
  { nombre: "Blusas", estado: "activa" },
  { nombre: "Pantalones", estado: "activa" },
  { nombre: "Vestidos", estado: "activa" },
  { nombre: "Bolsos", estado: "activa" },
  { nombre: "Joyería", estado: "inactiva" },
  { nombre: "Faldas", estado: "activa" },
  { nombre: "Calzado", estado: "activa" },
  { nombre: "Chaquetas", estado: "activa" },
  { nombre: "Cinturones", estado: "activa" },
  { nombre: "Accesorios para cabello", estado: "activa" }
].map(categoria => ({
  _id: new ObjectId(),
  ...categoria,
  createdAt: new Date(),
  updatedAt: new Date()
}));

const productos = [
  {
    nombre: "Blusa floral",
    precioBase: 8500,
    stock: 10,
    categoriaId: categorias[0]._id,
    tipo: "prenda",
    descripcion: "Talla M"
  },
  {
    nombre: "Pantalón recto",
    precioBase: 12000,
    stock: 4,
    categoriaId: categorias[1]._id,
    tipo: "prenda"
  },
  {
    nombre: "Vestido midi",
    precioBase: 18000,
    stock: 5,
    categoriaId: categorias[2]._id,
    tipo: "prenda"
  },
  {
    nombre: "Bolso pequeño",
    precioBase: 9500,
    stock: 6,
    categoriaId: categorias[3]._id,
    tipo: "accesorio"
  },
  {
    nombre: "Collar dorado",
    precioBase: 4500,
    stock: 12,
    categoriaId: categorias[4]._id,
    tipo: "accesorio"
  },
  {
    nombre: "Blusa blanca",
    precioBase: 7500,
    stock: 8,
    categoriaId: categorias[0]._id,
    tipo: "prenda"
  },
  {
    nombre: "Vestido casual",
    precioBase: 15000,
    stock: 3,
    categoriaId: categorias[2]._id,
    tipo: "prenda"
  },
  {
    nombre: "Bolso negro",
    precioBase: 11000,
    stock: 7,
    categoriaId: categorias[3]._id,
    tipo: "accesorio"
  },
  {
    nombre: "Falda plisada",
    precioBase: 10500,
    stock: 0,
    categoriaId: categorias[5]._id,
    tipo: "prenda"
  },
  {
    nombre: "Sandalias beige",
    precioBase: 14500,
    stock: 9,
    categoriaId: categorias[6]._id,
    tipo: "accesorio"
  },
  {
    nombre: "Chaqueta de mezclilla",
    precioBase: 22000,
    stock: 6,
    categoriaId: categorias[7]._id,
    tipo: "prenda"
  },
  {
    nombre: "Cinturón negro",
    precioBase: 5500,
    stock: 1,
    categoriaId: categorias[8]._id,
    tipo: "accesorio"
  }
].map(producto => ({
  _id: new ObjectId(),
  ...producto,
  createdAt: new Date(),
  updatedAt: new Date()
}));

const ventas = [
  {
    productoId: productos[0]._id,
    cantidad: 2,
    estado: "pagada",
    fecha: "2026-11-01"
  },
  {
    productoId: productos[1]._id,
    cantidad: 1,
    estado: "pendiente",
    fecha: "2026-11-02"
  },
  {
    productoId: productos[2]._id,
    cantidad: 1,
    estado: "pagada",
    fecha: "2026-11-03"
  },
  {
    productoId: productos[3]._id,
    cantidad: 2,
    estado: "cancelada",
    fecha: "2026-11-04"
  },
  {
    productoId: productos[4]._id,
    cantidad: 3,
    estado: "pagada",
    fecha: "2026-11-05"
  }
];

// Eliminar los datos anteriores de prueba
base.ventas.deleteMany({});
base.productos.deleteMany({});
base.categorias.deleteMany({});

// Cargar los nuevos registros
base.categorias.insertMany(categorias);
base.productos.insertMany(productos);
base.ventas.insertMany(ventas);

print("Datos iniciales de Boutique Calia cargados.");

print("Categorías: " + base.categorias.countDocuments());
print("Productos: " + base.productos.countDocuments());
print("Ventas: " + base.ventas.countDocuments());
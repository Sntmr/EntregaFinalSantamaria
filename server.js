import './database/db.js';


import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// "Base de datos" en memoria
let products = [
  { id: 1, name: 'Notebook Gamer', price: 1200, stock: 5 },
  { id: 2, name: 'Mouse Inalámbrico', price: 25, stock: 30 },
  { id: 3, name: 'Teclado Mecánico', price: 80, stock: 15 },
  { id: 4, name: 'Monitor 24"', price: 200, stock: 10 },
  { id: 5, name: 'Auriculares Bluetooth', price: 60, stock: 20 },
  { id: 6, name: 'PlayStation 5', price: 1500, stock: 5 }
];

let cart = [];

// Obtener productos
app.get('/api/products', (req, res) => {
  res.json(products);
});

// Obtener carrito
app.get('/api/cart', (req, res) => {
  res.json(cart);
});

// Agregar al carrito
app.post('/api/cart', (req, res) => {
  const { productId } = req.body;

  const product = products.find(p => p.id === productId);
  if (!product) {
    return res.status(404).json({ message: 'Producto no encontrado' });
  }
  if (product.stock <= 0) {
    return res.status(400).json({ message: 'Sin stock' });
  }

  const itemInCart = cart.find(item => item.id === productId);
  if (itemInCart) {
    itemInCart.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      quantity: 1
    });
  }

  product.stock -= 1;

  res.json({ message: 'Producto agregado al carrito', cart });
});

// Vaciar carrito
app.delete('/api/cart', (req, res) => {
  // Devolver stock
  cart.forEach(item => {
    const product = products.find(p => p.id === item.id);
    if (product) {
      product.stock += item.quantity;
    }
  });

  cart = [];
  res.json({ message: 'Carrito vaciado', cart });
});

// Sincronizar con la base de datos
import { sequelize } from './database/db.js';
import './models/User.js';

sequelize.sync({ alter: true })
  .then(() => console.log('Modelos sincronizados'))
  .catch(err => console.error(err));

// Rutas
import usersRouter from './routes/users.router.js';
app.use('/api/users', usersRouter);

import sessionsRouter from './routes/sessions.router.js';
app.use('/api/sessions', sessionsRouter);


// Passport

import passport from 'passport';
import { initializePassport } from './config/passport.config.js';

initializePassport();
app.use(passport.initialize());

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor escuchando en http://localhost:${PORT}`);
});
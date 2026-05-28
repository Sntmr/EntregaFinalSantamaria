import { Router } from 'express';
import { User } from '../models/User.js';
import { createHash } from '../utils/hash.js';

const router = Router();

// POST /api/users/register
router.post('/register', async (req, res) => {
  try {
    const { first_name, last_name, email, age, password } = req.body;

    // Validar campos obligatorios
    if (!first_name || !last_name || !email || !age || !password) {
      return res.status(400).json({ error: 'Faltan datos obligatorios' });
    }

    // Verificar si el email ya existe
    const userExists = await User.findOne({ where: { email } });
    if (userExists) {
      return res.status(400).json({ error: 'El email ya está registrado' });
    }

    // Crear usuario con contraseña encriptada
    const newUser = await User.create({
      first_name,
      last_name,
      email,
      age,
      password: createHash(password),
      role: 'user'
    });

    res.status(201).json({
      message: 'Usuario registrado correctamente',
      user: {
        id: newUser.id,
        email: newUser.email
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error al registrar usuario' });
  }
});

export default router;

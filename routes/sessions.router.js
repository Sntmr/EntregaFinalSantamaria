import { Router } from 'express';
import passport from 'passport';
import jwt from 'jsonwebtoken';

const router = Router();

router.post(
  '/login',
  passport.authenticate('login', { session: false }),
  async (req, res) => {
    const user = req.user;

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role
      },
      'coderSecret',
      { expiresIn: '24h' }
    );

    res.json({
      message: 'Login exitoso',
      token
    });
  }
);



router.get(
  '/current',
  passport.authenticate('jwt', { session: false }),
  (req, res) => {
    res.json({
      message: 'Usuario autenticado',
      user: {
        id: req.user.id,
        email: req.user.email,
        role: req.user.role
      }
    });
  }
);

export default router;

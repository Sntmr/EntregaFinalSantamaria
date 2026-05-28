import { Sequelize } from 'sequelize';

export const sequelize = new Sequelize(
  'Entrega1BackendII',   // nombre de tu base
  'postgres',    // usuario
  'santamaria02', // contraseña
  {
    host: 'localhost',
    dialect: 'postgres',
    logging: false
  }
);


sequelize.authenticate()
  .then(() => console.log('PostgreSQL conectado'))
  .catch(err => console.error('Error de conexión:', err));
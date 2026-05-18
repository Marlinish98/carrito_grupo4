const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
    'carrito_DB',
    'root',
    'Carrito123',
    {
        host: 'localhost',
        port: 3306,
        dialect: 'mysql',
    }
   
);

sequelize.authenticate()
  .then(() => {
    console.log('conexion establecida correctamente');
  })
  .catch((err) => {
    console.log('error de conexion', err);
  });

module.exports = sequelize;
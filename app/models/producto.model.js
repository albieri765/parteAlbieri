export default (sequelize, Sequelize) => {
  const Producto = sequelize.define('Producto', {
    codigo_barras: {
      type: Sequelize.STRING,
      allowNull: false
    },
    nombre: {
      type: Sequelize.STRING,
      allowNull: false
    },
    precio: {
      type: Sequelize.DECIMAL(10, 2),
      allowNull: false
    },
    stock: {
      type: Sequelize.INTEGER,
      defaultValue: 0
    },
    tiendaId: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    categoriaId: {
      type: Sequelize.INTEGER,
      allowNull: false
    },
    usuarioId: {
      type: Sequelize.INTEGER,
      allowNull: true
    }
  });
  return Producto;
};
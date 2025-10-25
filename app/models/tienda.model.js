export default (sequelize, Sequelize) => {
  const Tienda = sequelize.define('Tienda', {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nombre_tienda: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    },
    creado_por: {
      type: Sequelize.INTEGER,
      allowNull: true
    },
  });
  return Tienda;
};
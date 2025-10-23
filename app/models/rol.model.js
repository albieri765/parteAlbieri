export default (sequelize, Sequelize) => {
  const Rol = sequelize.define('Rol', {
    id: {
      type: Sequelize.INTEGER,
      primaryKey: true,
      autoIncrement: true
    },
    nombre: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    }
  });
  return Rol;
};
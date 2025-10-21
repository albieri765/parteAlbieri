export default (sequelize, DataTypes) => {
  const Tienda = sequelize.define('Tienda', {
    nombre_tienda: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    ruc: {
      type: DataTypes.STRING,
      unique: true
    },
    producto_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    }
  });
  return Tienda;
};
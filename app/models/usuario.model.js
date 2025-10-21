export default (sequelize, DataTypes) => {
  const Usuario = sequelize.define('Usuario', {
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true
      }
    },
    password_hash: {
      type: DataTypes.STRING,
      allowNull: false
    },
    // Aquí se declaran las claves foráneas
    rol_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    tienda_id: {
      type: DataTypes.INTEGER,
      allowNull: true // Nulo para el 'superadmin'
    },
    producto_id: {
      type: DataTypes.INTEGER,
      allowNull: true // Nulo para el 'superadmin'
    }
  });
  return Usuario;
};
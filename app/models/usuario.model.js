export default (sequelize, Sequelize) => {
  const Usuario = sequelize.define('Usuario', {
    email: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true,
      validate: {
        isEmail: true
      }
    },
    password_hash: {
      type: Sequelize.STRING,
      allowNull: false
    },
    activo: {
      type: Sequelize.BOOLEAN,
      defaultValue: true
    },
    tiendaId: {
      type: Sequelize.INTEGER,
      allowNull: false
    }
  });
  return Usuario;
};
module.exports = (sequelize, DataTypes) => {
  const Producto = sequelize.define('Producto', {
    codigo_barras: {
      type: DataTypes.STRING,
      allowNull: false
    },
    nombre: {
      type: DataTypes.STRING,
      allowNull: false
    },
    precio: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false
    },
    stock: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    },
    // Aquí se declaran las claves foráneas
    tienda_id: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    categoria_id: {
      type: DataTypes.INTEGER,
      allowNull: true // Un producto puede no tener categoría
    },
    creado_por_usuario_id: {
      type: DataTypes.INTEGER,
      allowNull: true // Nulo si el sistema lo crea, etc.
    }
  });
  return Producto;
};
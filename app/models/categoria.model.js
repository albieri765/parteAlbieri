export default (sequelize, DataTypes) => {
    const Categoria = sequelize.define('Categoria', {
        nombre: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        producto_id: {
            type: DataTypes.INTEGER,
            allowNull: false
        }
    });
    return Categoria;
};
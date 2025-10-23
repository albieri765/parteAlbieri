import sequelize from './db.js';
import Usuario from './models/usuario.model.js';
import Rol from './models/rol.model.js';
import Tienda from './models/tienda.model.js';
import Producto from './models/producto.model.js';
import Categoria from './models/categoria.model.js';

// Rol M - M Usuario
Rol.belongsToMany(Usuario, {
    through: 'rol_usuario',
    foreignKey: 'rolId', 
    otherKey: 'usuarioId'
});

Usuario.belongsToMany(Rol, { 
    through: 'rol_usuario',
    foreignKey: 'usuarioId', 
    otherKey: 'rolId',
    as: 'roles'
});

// Usuario 1 - M Producto
Usuario.hasMany(Producto, { foreignKey: 'usuarioId', as: 'productos' });
Producto.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'usuario' });

//Producto pertenece a una Categoria (1 - N)
Categoria.hasMany(Producto, { foreignKey: 'categoriaId', as: 'productos' });
Producto.belongsTo(Categoria, { foreignKey: 'categoriaId', as: 'categoria' });

// Tienda 1 - N Producto
Tienda.hasMany(Producto, { foreignKey: 'tiendaId', as: 'productos' });
Producto.belongsTo(Tienda, { foreignKey: 'tiendaId', as: 'tienda' });

// Tienda 1 - 1 Usuario
Usuario.hasOne(Tienda, { foreignKey: 'usuarioId', as: 'tienda' });
Tienda.belongsTo(Usuario, { foreignKey: 'usuarioId', as: 'usuario' });

// Exportar modelos por comodidad (opcional)
export { sequelize, Usuario, Rol, Tienda, Producto, Categoria };
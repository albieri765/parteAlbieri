import sequelize from './db.js';
import Sequelize  from 'sequelize';
import Usuario from '../models/usuario.model.js';
import Rol from '../models/rol.model.js';
import Tienda from '../models/tienda.model.js';
import Producto from '../models/producto.model.js';
import Categoria from '../models/categoria.model.js';

const db = {};

db.sequelize = sequelize;
db.Sequelize = Sequelize;

db.Role = Rol(sequelize, Sequelize);
db.Usuario = Usuario(sequelize, Sequelize);
db.Tienda = Tienda(sequelize, Sequelize);
db.Producto = Producto(sequelize, Sequelize);
db.Categoria = Categoria(sequelize, Sequelize);

// Rol M - M Usuario
db.Role.belongsToMany( db.Usuario, {
    through: 'rol_usuario',
    foreignKey: 'rolId', 
    otherKey: 'usuarioId'
});

db.Usuario.belongsToMany( db.Role, { 
    through: 'rol_usuario',
    foreignKey: 'usuarioId', 
    otherKey: 'rolId',
    as: 'roles'
});

// Usuario 1 - M Producto
db.Usuario.hasMany( db.Producto, { 
    foreignKey: 'usuarioId', 
    as: 'productos' 
});

db.Producto.belongsTo( db.Usuario, { 
    foreignKey: 'usuarioId', 
    as: 'usuario' 
});

//Producto pertenece a una Categoria (1 - N)
db.Categoria.hasMany( db.Producto, { 
    foreignKey: 'categoriaId', 
    as: 'productos' 
});

db.Producto.belongsTo( db.Categoria, { 
    foreignKey: 'categoriaId', 
    as: 'categoria' 
});

// Tienda 1 - N Producto
db.Tienda.hasMany( db.Producto, { 
    foreignKey: 'tiendaId', 
    as: 'productos' 
});

db.Producto.belongsTo( db.Tienda, { 
    foreignKey: 'tiendaId', 
    as: 'tienda' 
});

// Tienda M - 1 Usuario
db.Tienda.hasMany(db.Usuario, {
    foreignKey: 'tiendaId',
    as: 'usuarios'
});

db.Usuario.belongsTo(db.Tienda, {
    foreignKey: 'tiendaId',
    as: 'tienda'
});

// Tienda 1 - N Categoria
db.Tienda.hasMany(db.Categoria, { 
    foreignKey: 'tiendaId', 
    as: 'categorias' 
});

db.Categoria.belongsTo(db.Tienda, { 
    foreignKey: 'tiendaId', 
    as: 'tienda' 
});


db.ROLES = [
    'super_admin',
    'admin_tienda',
    'admin_tienda_secundario',
    'empleado_tienda'
];

export default db;
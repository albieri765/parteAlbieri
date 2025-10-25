import db from '../config/asociaciones.js';

const Producto = db.Producto;
const Categoria = db.Categoria;

// Obtener todos los productos Para roles: 'admin_tienda', 'user_tienda'
export const obtenerProductos = async (req, res) => {
    try {
        // Obtenemos el ID de la tienda del token
        const tiendaId = req.usuario_tienda_id;

        const productos = await Producto.findAll({
            // ¡CLAVE! Filtra los productos para que solo devuelva
            // los que pertenecen a la tienda del usuario logueado.
            where: { tienda_id: tiendaId },
            // include: {
            //     model: Categoria,
            //     as: 'categoria', // Usa el alias de tus asociaciones
            //     attributes: ['nombre'] // Solo trae el nombre de la categoría
            // }
        });

        res.json(productos);

    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Error al obtener productos' });
    }
}

// Obtener un producto por ID 'admin_tienda', 'user_tienda'
export const getProductoById = async (req, res) => {
    try {
        const tiendaId = req.usuario_tienda_id;
        

        const producto = await Producto.findByPk(req.params.id);
        if (!producto) {
            return res.status(404).json({ error: 'Producto no encontrado' });
        }
        res.json(producto);
    } catch (error) {
        console.error('Error al obtener el producto:', error);
        res.status(500).json({ error: 'Error al obtener el producto' });
    }
};

// Obtener todos los productos Para rol: 'super_admin'
export const obtenerTodosLosProductos = async (req, res) => {
    try {
        // Este controlador es para el super_admin.
        // NO filtra por tienda_id.
        const productos = await Producto.findAll({ include: 'tienda' }); //
        res.json(productos);

    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Error al obtener reporte' });
    }
}

// Obtener producto por Id para 'super_admin'

// Crear producto para 'admin_tienda' 'user_tienda' 'admin_tienda_secundario'

// Actualizar producto para 'admin_tienda' 'user_tienda' 'admin_tienda_secundario'

// Eliminar producto para 'admin_tienda''admin_tienda_secundario'


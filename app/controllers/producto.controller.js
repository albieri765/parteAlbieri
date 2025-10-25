import db from '../config/asociaciones.js';

const Producto = db.Producto;
const Categoria = db.Categoria;
const Tienda = db.Tienda;

/**
 * Creando un nuevo producto
 */

export const createProducto = async (req, res) => {
    try {
        const { codigo_barras, nombre, precio, stock, categoriaId } = req.body;
        const tiendaId = req.usuario_tienda_id;

        const existe = await Producto.findOne({ where: { codigo_barras, tiendaId } });
        if (existe) { return res.status(400).json({ msg: 'Ya existe el producto con este codigo en la tienda.' }); }

        const producto = await Producto.create({
            codigo_barras,
            nombre,
            precio: Number(precio) || 0,
            stock: Number(stock) || 0,
            categoriaId,
            tiendaId,
            usuarioId: req.usuario_id
        });
        res.status(201).json(producto);
    }  catch(error){
        console.log(error);
        res.status(500).json({ msg: "Error al crear producto"});
    } 
};

/**
 * Listar todos los productos de la tienda del usuario
 */
export const getProductos = async (req, res) => {
    try {
        const tiendaId = req.usuario_tienda_id;
        const productos = await Producto.findAll({
        where: { tiendaId },
        include: [{ model: Categoria, as: 'categoria' }]
        });
        res.json(productos);
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error al obtener productos.' });
    }
};
/**
 * Obtener un producto por ID
 */
export const getProductoById = async (req, res) => {
    try {
        const { id } = req.params;
        const tiendaId = req.usuario_tienda_id;

        const producto = await Producto.findOne({
        where: { id, tiendaId },
        include: [{ model: Categoria, as: 'categoria' }]
        });

        if (!producto) return res.status(404).json({ msg: 'Producto no encontrado' });
        res.json(producto);
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error al obtener producto' });
    }
};

/**
 * Actualizar datos de un producto
 */
export const updateProducto = async (req, res) => {
    try {
        const { id } = req.params;
        const tiendaId = req.usuario_tienda_id;

        const producto = await Producto.findOne({ where: { id, tiendaId}});
        if (!producto) return res.status(404).json({ msg: 'Producto no encontrado' });  

        await producto.update(req.body);
        res.json(producto);
    } catch (error){
        console.error(error);
        res.status(500).json({ msg: "Error al actualizar producto"});
    }
};

/**
 * Eliminar un producto
 */
export const deleteProducto = async (req, res) => {
    try {
        const { id } = req.params;
        const tiendaId = req.usuario_tienda_id;

        const producto = await Producto.findOne({ where: { id, tiendaId } });
        if (!producto) return res.status(404).json({ msg: 'Producto no encontrado.' });

        await producto.destroy();
        res.json({ msg: "Producto eliminado correctamente."});

    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Error al eliminar producto. "})
    }
};

/**
 * Actualizar stock (entrada o salida)
 */
export const updateStock = async (req, res) => {
    try {
        const { id } = req.params;
        let { cantidad } = req.body;
        const tiendaId = req.usuario_tienda_id;

        cantidad = Number(cantidad);
        if (Number.isNaN(cantidad)) return res.status(400).json({ msg: 'Cantidad inválida.' });

        const producto = await Producto.findOne({ where: { id, tiendaId } });
        if (!producto) return res.status(404).json({ msg: 'Producto no encontrado.' });

        const nuevoStock = Number(producto.stock) + cantidad;
        if (nuevoStock < 0) return res.status(400).json({ msg: 'Stock no puede ser negativo.' });

        producto.stock = nuevoStock;
        await producto.save();

        return res.json({ msg: 'Stock actualizado', producto });
    } catch (error) {
        console.error(error);
        return res.status(500).json({ msg: 'Error al actualizar stock' });
    }
};
/**
 * Buscar producto por codigo de barras 
 */
export const scanProducto = async (req, res) => {
    try {
        const { codigo_barras } = req.body;
        const tiendaId = req.usuario_tienda_id;

        const producto = await Producto.findOne({ where: { codigo_barras, tiendaId } });
        if (!producto) return res.status(404).json({ msg: 'Producto no encontrado.' });

        res.json(producto);
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error al escanear producto.' });
    }
};

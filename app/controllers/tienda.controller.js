import db from '../config/asociaciones.js';

const Tienda = db.Tienda;
const Usuario = db.Usuario;
const Producto = db.Producto;

/**
 * Crear una nueva tienda (solo super_admin)
 */
export const createTienda = async (req, res) => {
    try {
        const { nombre_tienda } = req.body;

        const existe = await Tienda.findOne({ where: { nombre_tienda } });
        if (existe) return res.status(400).json({ msg: "Ya existe una tienda con ese nombre"});

        const tienda = await Tienda.create({ nombre_tienda });
        res.status(201).json(tienda);
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Error al crear tienda" });
    }
};
/**
 * Listar todas las tiendas (solo super_admin)
 */
export const getTiendas = async (req, res) => {
    try {
        const tiendas = await Tienda.findAll();
        res.json(tiendas);
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: "Error al obtener tiendas" });
    }
};

/**
 * Obtener tienda por ID
 */
export const getTiendaById = async (req, res) => {
    try {
        const { id } = req.params;
        const tienda = await Tienda.findByPk(id);

        if (!tienda) return res.status(404).json({ msg: 'Tienda no encontrada' });
        res.json(tienda);
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error al obtener tienda' });
    }
};
/**
 * Actualizar tienda
 */
export const updateTienda = async (req, res) => {
    try {
        const { id } = req.params;
        const tienda = await Tienda.findByPk(id);

        if (!tienda) return res.status(404).json({ msg: 'Tienda no encontrada' });

        await tienda.update(req.body);
        res.json(tienda);
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error al actualizar tienda' });
    }
};
/**
 * Eliminar tienda (y sus usuarios/productos)
 */
export const deleteTienda = async (req, res) => {
    try {
        const { id } = req.params;
        const tienda = await Tienda.findByPk(id);

        if (!tienda) return res.status(404).json({ msg: 'Tienda no encontrada' });

        await Producto.destroy({ where: { tiendaId: id } });
        await Usuario.destroy({ where: { tienda_id: id } });
        await tienda.destroy();

        res.json({ msg: 'Tienda y datos asociados eliminados' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error al eliminar tienda' });
    }
};
/**
 * Listar usuarios por tienda
 */
export const getUsuariosByTienda = async (req, res) => {
    try {
        const { id } = req.params;
        const usuarios = await Usuario.findAll({ where: { tienda_id: id } });
        res.json(usuarios);
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error al obtener usuarios de tienda' });
    }
};
/**
 * Listar productos por tienda (solo super_admin)
 */
export const getProductosByTienda = async (req, res) => {
    try {
        const { id } = req.params;
        const productos = await Producto.findAll({ where: { tiendaId: id } });
        res.json(productos);
    } catch (error) {
        console.error(error);
        res.status(500).json({ msg: 'Error al obtener productos de tienda' });
    }
};

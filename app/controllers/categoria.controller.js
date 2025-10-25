import db from '../config/asociaciones.js';

const Categoria = db.Categoria;

export const createCategoria = async (req, res) => {
    const { nombre } = req.body;
    const tiendaId = req.usuario_tienda_id; // Obtenido del token

    try {
        // Verificar si ya existe una categoría con ese nombre EN ESA TIENDA
        const existeCategoria = await Categoria.findOne({
            where: { nombre, tiendaId }
        });

        if (existeCategoria) {
            return res.status(400).json({ msg: 'Ya existe una categoría con ese nombre en tu tienda' });
        }

        const categoria = await Categoria.create({
            nombre,
            tiendaId: tiendaId // ¡CLAVE! Se asigna a la tienda del usuario
        });

        res.status(201).json(categoria);

    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Error al crear la categoría' });
    }
}

export const getCategorias = async (req, res) => {
    const tiendaId = req.usuario_tienda_id;

    try {
        const categorias = await Categoria.findAll({
            where: { tiendaId: tiendaId } // ¡CLAVE! Solo las de su tienda
        });
        res.json(categorias);

    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Error al obtener categorías' });
    }
}

export const getCategoriaById = async (req, res) => {
    const { id } = req.params;
    const tiendaId = req.usuario_tienda_id;

    try {
        const categoria = await Categoria.findOne({
            where: { 
                id: id,
                tiendaId: tiendaId // ¡CLAVE DE SEGURIDAD!
            }
        });

        if (!categoria) {
            return res.status(404).json({ msg: 'Categoría no encontrada o no pertenece a tu tienda' });
        }
        res.json(categoria);

    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Error al obtener categoría' });
    }
}

export const updateCategoria = async (req, res) => {
    const { id } = req.params;
    const { nombre } = req.body;
    const tiendaId = req.usuario_tienda_id;

    try {
        const categoria = await Categoria.findOne({
            where: { id: id, tiendaId: tiendaId } // ¡CLAVE DE SEGURIDAD!
        });

        if (!categoria) {
            return res.status(404).json({ msg: 'Categoría no encontrada o no pertenece a tu tienda' });
        }

        // Actualizar
        categoria.nombre = nombre;
        await categoria.save();

        res.json(categoria);

    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Error al actualizar categoría' });
    }
}

export const deleteCategoria = async (req, res) => {
    const { id } = req.params;
    const tiendaId = req.usuario_tienda_id;

    try {
        const categoria = await Categoria.findOne({
            where: { id: id, tiendaId: tiendaId } // ¡CLAVE DE SEGURIDAD!
        });

        if (!categoria) {
            return res.status(404).json({ msg: 'Categoría no encontrada o no pertenece a tu tienda' });
        }

        // (Opcional: aquí podrías verificar si la categoría tiene productos asociados antes de borrar)
        
        await categoria.destroy();
        res.json({ msg: 'Categoría eliminada' });

    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Error al eliminar categoría' });
    }
}
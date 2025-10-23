import jwt from 'jsonwebtoken';
import db from '../config/asociaciones.js';
import dotenv from 'dotenv';
dotenv.config();

const Usuario = db.Usuario;

/**
 * Valida el token JWT de autenticación de un usuario.
 * 
 * @param {Object} req - Request con datos de autenticación.
 * @param {Object} res - Response para el cliente.
 * @param {Function} next - Middleware o controlador siguiente.
 * 
 * @throws {Error} - Errores al validar el token JWT.
 */

export const validarJWT = async (req, res, next) => {
    const token = req.header('x-token');

    if (!token) {
        return res.status(401).json({ msg: 'No hay token en la petición' });
    }

    try {
        // 1. Verificar el token
        const { uid, tienda_id, roles } = jwt.verify(token, process.env.JWT_SECRET);

        // 2. Leer el usuario de la BD (para tenerlo fresco)
        const usuario = await Usuario.findByPk(uid);

        if (!usuario) {
            return res.status(401).json({ msg: 'Token no válido - usuario no existe' });
        }

        // 3. Adjuntar los datos del usuario al request
        // Ahora, CUALQUIER ruta protegida tendrá acceso a req.usuario
        req.usuario = usuario; 
        req.usuario_id = uid;
        req.usuario_tienda_id = tienda_id;
        req.usuario_roles = roles; // Ej: ['admin_tienda']

        next(); // Continuar al siguiente middleware o controlador

    } catch (error) {
        console.log(error);
        res.status(401).json({ msg: 'Token no válido' });
    }
}
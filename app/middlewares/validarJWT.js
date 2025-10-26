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
    let token = req.header('x-token');

    if (!token) {
        const authHeader = req.header('Authorization');
        if (authHeader && authHeader.startsWith('Bearer ')) {
            token = authHeader.split(' ')[1]; // Extrae solo el token
        }
    }

    if (!token) {
        return res.status(401).json({ msg: 'No hay token en la petición' });
    }

    try {
        
        const { uid, tiendaId, roles } = jwt.verify(token, process.env.JWT_SECRET);

        const usuario = await Usuario.findByPk(uid);
        if (!usuario) {
            return res.status(401).json({ msg: 'Token no válido - usuario no existe' });
        }

        if (!usuario.activo) {
            return res.status(401).json({ msg: 'Token no válido - usuario inactivo' });
        }

        req.usuario = usuario;
        req.usuario_id = uid;
        req.usuario_tienda_id = tiendaId;
        req.usuario_roles = roles; // Ej: ['super_admin', 'admin_tienda']

        // ✅ 4. Continuar
        next();

    } catch (error) {
        console.error('❌ Error al validar token:', error.message);
        return res.status(401).json({ msg: 'Token no válido' });
    }
};
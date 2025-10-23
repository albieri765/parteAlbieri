import db from '../config/asociaciones.js';
import bcrypt from 'bcryptjs'; 
import { generarJWT } from '../helpers/generar-jwt.js';

const Usuario = db.Usuario;

/**
 * Realiza el login de un usuario.
 * 
 * @param {Object} req - Request con datos de autenticación.
 * @param {Object} res - Response para el cliente.
 * 
 * @returns {Promise<Object>} - Promesa que se resuelve con el usuario y el token JWT.
 */
export const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        // 1. Verificar si el email existe
        const usuario = await Usuario.findOne({ where: { email } });
        if (!usuario) {
            return res.status(400).json({ msg: 'Usuario / Password no son correctos' });
        }

        // 2. Verificar la contraseña
        const validPassword = bcrypt.compareSync(password, usuario.password_hash);
        if (!validPassword) {
            return res.status(400).json({ msg: 'Usuario / Password no son correctos' });
        }

        // 3. Obtener roles (¡Clave para tu setup M-M!)
        const rolesDB = await usuario.getRoles(); // [cite: 14]
        const roles = rolesDB.map(rol => rol.nombre); // Ej: ['admin_tienda', 'user_tienda']

        // 4. Generar el JWT
        const token = await generarJWT(usuario.id, usuario.tienda_id, roles);

        res.json({
            usuario,
            token
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Hable con el administrador' });
    }
}

// ... aquí iría tu función de register() ...
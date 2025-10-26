import db from '../config/asociaciones.js';
import bcrypt from 'bcryptjs'; 
import { generarJWT } from '../helpers/generar-jwt.js';

const Usuario = db.Usuario;
const Tienda = db.Tienda;
const Role = db.Role;

/**
 * Verifica credenciales, genera JWT con userId, role, tiendaId.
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
        const token = await generarJWT(usuario.id, usuario.tiendaId, roles);

        res.json({
            usuario: {
                id: usuario.id,
                email: usuario.email,
                tiendaId: usuario.tiendaId,
                roles: roles
            },
            token
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Hable con el administrador' });
    }
}
export const crearUsuario = async (req, res) => {
    try {
        // ✅ Datos del usuario autenticado
        const usuarioAuth = req.usuario;
        const rolesAuth = req.usuario_roles || [];
        const tiendaAuthId = req.usuario_tienda_id;

        // ✅ Datos del nuevo usuario
        const { email, password, rolNombre, tiendaId } = req.body;

        if (rolesAuth.includes("super_admin")) {
        // Solo puede crear admin_tienda
        if (rolNombre !== "admin_tienda") {
            return res.status(403).json({
            msg: "El super_admin solo puede crear admin_tienda.",
            });
        }

        // Validar tienda
        const tienda = await db.Tienda.findByPk(tiendaId);
        if (!tienda) {
            return res.status(400).json({ msg: "Tienda no encontrada." });
        }

        // Crear admin_tienda
        const existeEmail = await db.Usuario.findOne({ where: { email } });
        if (existeEmail) {
            return res.status(400).json({ msg: "El correo ya existe." });
        }

        const rol = await db.Role.findOne({ where: { nombre: "admin_tienda" } });
        if (!rol)
            return res.status(400).json({ msg: "Rol admin_tienda no encontrado." });

        const salt = bcrypt.genSaltSync();
        const password_hash = bcrypt.hashSync(password, salt);

        const usuario = await db.Usuario.create({
            email,
            password_hash,
            tiendaId: tiendaAuthId,
        });

        await usuario.addRole(rol);

        return res.status(201).json({
            msg: "Admin tienda creado correctamente.",
            usuario,
        });
        }

        // --- 🏪 Si el creador es un admin_tienda ---
        if (rolesAuth.includes("admin_tienda")) {
        if (!["admin_tienda_secundario", "empleado_tienda"].includes(rolNombre)) {
            return res.status(403).json({
            msg: "Rol no permitido para admin_tienda.",
            });
        }

        // Crear usuario dentro de su misma tienda
        const existeEmail = await db.Usuario.findOne({ where: { email } });
        if (existeEmail) {
            return res.status(400).json({ msg: "El correo ya existe." });
        }

        const rol = await db.Role.findOne({ where: { nombre: rolNombre } });
        if (!rol) {
            return res.status(400).json({ msg: "Rol no encontrado." });
        }

        const salt = bcrypt.genSaltSync();
        const password_hash = bcrypt.hashSync(password, salt);

        const usuario = await db.Usuario.create({
            email,
            password_hash,
            tiendaId: tiendaAuthId, // 👈 usa la tienda del admin
        });

        await usuario.addRole(rol);

        return res.status(201).json({
            msg: "Usuario de tienda creado correctamente.",
            usuario,
        });
        }

        // --- 🚫 Si es otro rol ---
        return res
        .status(403)
        .json({ msg: "No tiene permisos para crear usuarios." });
    } catch (error) {
        console.error(error);
        res.status(500).json({
        msg: "Error en el servidor. Hable con el administrador.",
        error,
        });
    }
};


export const refreshToken = async (req, res) => {
    // El middleware validarJWT ya hizo la validación y adjuntó los datos
    const { usuario_id, usuario_tienda_id, usuario_roles } = req;

    try {
        // Generar un nuevo JWT con la misma información
        const token = await generarJWT(usuario_id, usuario_tienda_id, usuario_roles);
        
        res.json({
            ok: true,
            token
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Error al renovar el token' });
    }
}

export const getProfile = async (req, res) => {
    // req.usuario es adjuntado por el middleware validarJWT
    const usuario = req.usuario;
    const roles = req.usuario_roles;

    res.json({
        id: usuario.id,
        email: usuario.email,
        tiendaId: usuario.tiendaId,
        activo: usuario.activo,
        roles: roles
    });
}

export const logout = async (req, res) => {
    // No hay nada que hacer en el backend con un JWT stateless.
    // El frontend debe destruir el token en su almacenamiento local.
    res.json({ msg: 'Logout exitoso. El cliente debe borrar el token.' });
}
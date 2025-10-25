import db from '../config/asociaciones.js';
import bcrypt from 'bcryptjs'; 
import { generarJWT } from '../helpers/generar-jwt.js';

const Usuario = db.Usuario;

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
        const token = await generarJWT(usuario.id, usuario.tienda_id, roles);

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
    // El 'admin_tienda' que crea el usuario viene en req (del middleware)
    const adminTiendaId = req.usuario_tienda_id; 
    
    // Datos del nuevo empleado
    const { email, password, rolNombre } = req.body; // Ej. rolNombre: 'empleado_tienda'

    // Validación simple de roles
    if (!['empleado_tienda', 'admin_tienda_secundario'].includes(rolNombre)) {
        return res.status(400).json({ msg: 'Rol no permitido' });
    }

    try {
        // Verificar si el correo existe
        const existeEmail = await Usuario.findOne({ where: { email } });
        if (existeEmail) {
            return res.status(400).json({ msg: 'El correo ya existe' });
        }

        // Buscar el ID del rol
        const rol = await Rol.findOne({ where: { nombre: rolNombre } });
        if (!rol) {
            return res.status(400).json({ msg: 'Rol no encontrado' });
        }

        // Encriptar contraseña
        const salt = bcrypt.genSaltSync();
        const password_hash = bcrypt.hashSync(password, salt);

        // Crear el nuevo usuario
        const usuario = await Usuario.create({ 
            email, 
            password_hash, 
            tiendaId: adminTiendaId // ¡CLAVE! Se asigna a la tienda del admin que lo crea
        });

        // Asignar el rol al usuario
        await usuario.addRole(rol);

        res.status(201).json({ msg: 'Usuario creado', usuario });

    } catch (error) {
        console.log(error);
        res.status(500).json({ msg: 'Hable con el administrador' });
    }   
}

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
// Este middleware se ejecuta DESPUÉS de validarJWT

// Función flexible que comprueba si el usuario tiene CUALQUIERA de los roles permitidos
export const tieneRol = (...roles) => {
    return (req, res, next) => {
        
        if (!req.usuario) {
            return res.status(500).json({ msg: 'Se quiere verificar el rol sin validar el token primero' });
        }

        // req.usuario_roles fue adjuntado en validarJWT.js
        const rolesUsuario = req.usuario_roles; 

        // Comprobamos si alguno de los roles del usuario está en la lista de roles permitidos
        const tienePermiso = rolesUsuario.some(rol => roles.includes(rol));

        if (!tienePermiso) {
            return res.status(403).json({ 
                msg: `El servicio requiere uno de estos roles: ${roles.join(', ')}` 
            });
        }
        
        next();
    }
}

// Helpers específicos (opcional, pero útil)
export const esSuperAdmin = (req, res, next) => {
    if (!req.usuario) {
        return res.status(500).json({ msg: 'Se quiere verificar el rol sin validar el token primero' });
    }
    if (!req.usuario_roles.includes('super_admin')) { // [cite: 22]
        return res.status(403).json({ msg: 'Acceso denegado. Se requiere rol de Super Administrador.' });
    }
    next();
}

export const esAdminTienda = (req, res, next) => {
    if (!req.usuario) {
        return res.status(500).json({ msg: 'Se quiere verificar el rol sin validar el token primero' });
    }
    if (!req.usuario_roles.includes('admin_tienda')) { // [cite: 22]
        return res.status(403).json({ msg: 'Acceso denegado. Se requiere rol de Administrador de Tienda.' });
    }
    next();
}

export const esAdminTiendaSecundario = (req, res, next) => {
    if (!req.usuario) {
        return res.status(500).json({ msg: 'Se quiere verificar el rol sin validar el token primero' });
    }
    if (!req.usuario_roles.includes('admin_tienda_secundario')) { // [cite: 22]
        return res.status(403).json({ msg: 'Acceso denegado. Se requiere rol de Administrador de Tienda Secundario.' });
    }
    next();
}

export const esUserTienda = (req, res, next) => {
    if (!req.usuario) {
        return res.status(500).json({ msg: 'Se quiere verificar el rol sin validar el token primero' });
    }
    if (!req.usuario_roles.includes('empleado_tienda')) { // [cite: 22]
        return res.status(403).json({ msg: 'Acceso denegado. Se requiere rol de Usuario de Tienda.' });
    }
    next();
}
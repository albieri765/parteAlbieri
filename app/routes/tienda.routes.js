import { Router } from 'express';
import { 
    createTienda, 
    getTiendas, 
    getTiendaById, 
    updateTienda, 
    deleteTienda, 
    getUsuariosByTienda, 
    getProductosByTienda 
} from '../controllers/tienda.controller.js';

import { validarJWT } from '../middlewares/validarJWT.js';
import { tieneRol } from '../middlewares/validarRoles.js';

const router = Router();

/**
 * RUTAS PARA TIENDAS
 * 
 * Solo el super_admin puede crear, editar o eliminar tiendas
 */

// Crear tienda
router.post('/', 
    [validarJWT, tieneRol('super_admin')], 
    createTienda
);

// Listar todas las tiendas
router.get('/', 
    [validarJWT, tieneRol('super_admin')], 
    getTiendas
);

// Obtener una tienda por ID
router.get('/:id', 
    [validarJWT, tieneRol('super_admin', 'admin_tienda', 'admin_tienda_secundario')], 
    getTiendaById
);

// Actualizar tienda
router.put('/:id', 
    [validarJWT, tieneRol('super_admin')], 
    updateTienda
);

// Eliminar tienda
router.delete('/:id', 
    [validarJWT, tieneRol('super_admin')], 
    deleteTienda
);

// Obtener usuarios de una tienda
router.get('/:id/usuarios', 
    [validarJWT, tieneRol('super_admin', 'admin_tienda')], 
    getUsuariosByTienda
);

// Obtener productos de una tienda
router.get('/:id/productos', 
    [validarJWT, tieneRol('super_admin', 'admin_tienda', 'admin_tienda_secundario')], 
    getProductosByTienda
);

export default router;

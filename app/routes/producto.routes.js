import { Router } from 'express';
import { 
    createProducto, 
    getProductos, 
    getProductoById, 
    updateProducto, 
    deleteProducto, 
    updateStock, 
    scanProducto 
} from '../controllers/producto.controller.js';

import { validarJWT } from '../middlewares/validarJWT.js';
import { tieneRol } from '../middlewares/validarRoles.js';

const router = Router();

/**
 * RUTAS PARA PRODUCTOS
 * 
 * Solo usuarios autenticados pueden acceder
 * Algunos endpoints están limitados por rol
 */

// Crear un producto 
router.post('/', 
    [validarJWT, tieneRol('admin_tienda', 'admin_tienda_secundario')], 
    createProducto
);

// Listar todos los productos de la tienda 
router.get('/', 
    [validarJWT, tieneRol('admin_tienda', 'admin_tienda_secundario', 'empleado_tienda')], 
    getProductos
);

// Obtener un producto por ID 
router.get('/:id', 
    [validarJWT, tieneRol('admin_tienda', 'admin_tienda_secundario', 'empleado_tienda')], 
    getProductoById
);

// Actualizar un producto 
router.put('/:id', 
    [validarJWT, tieneRol('admin_tienda', 'admin_tienda_secundario')], 
    updateProducto
);

// Eliminar un producto
router.delete('/:id', 
    [validarJWT, tieneRol('admin_tienda')], 
    deleteProducto
);

// Actualizar stock 
router.patch('/:id/stock', 
    [validarJWT, tieneRol('admin_tienda', 'admin_tienda_secundario', 'empleado_tienda')], 
    updateStock
);

// Buscar producto por código de barras 
router.post('/scan', 
    [validarJWT, tieneRol('admin_tienda', 'admin_tienda_secundario', 'empleado_tienda')], 
    scanProducto
);

export default router;
import express from 'express';
import { 
    createCategoria, 
    getCategorias, 
    getCategoriaById, 
    updateCategoria, 
    deleteCategoria 
} from '../controllers/categoria.controller.js';
import { 
    esAdminTienda, 
    esAdminTiendaSecundario,
    esUserTienda
} from '../middlewares/validarRoles.js';
import { validarJWT } from '../middlewares/validarJWT.js';

const middlewareAdmin = [validarJWT, esAdminTienda, esAdminTiendaSecundario];
const middlewareUser = [validarJWT, esUserTienda];
const router = express.Router();

router.post('/crear-categoria', middlewareAdmin, createCategoria);
router.get('/obtener-categorias', middlewareUser, getCategorias);
router.get('/obtener-categoria/:id', middlewareUser, getCategoriaById);
router.put('/actualizar-categoria/:id', middlewareAdmin, updateCategoria);
router.delete('/eliminar-categoria/:id', middlewareAdmin, deleteCategoria);

export default router;
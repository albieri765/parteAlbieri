import express from 'express';
import {
    crearUsuario,
    login,
    refreshToken
} from '../controllers/auth.controller.js';
import { 
    esAdminTienda, 
    esAdminTiendaSecundario, 
} from '../middlewares/validarRoles.js';

const router = express.Router();

router.post('/login', login);
router.post('/refresh-token', refreshToken);
router.post('/crear-usuario', [esAdminTienda, esAdminTiendaSecundario], crearUsuario);

export default router;
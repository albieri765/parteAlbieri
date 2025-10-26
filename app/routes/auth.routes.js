import express from 'express';
import {
    crearUsuario,
    login,
    refreshToken
} from '../controllers/auth.controller.js';
import { validarJWT } from '../middlewares/validarJWT.js';
import { 
    esAdminTienda, 
    esAdminTiendaSecundario, 
} from '../middlewares/validarRoles.js';

const router = express.Router();

router.post('/login', login);
router.post('/refresh-token', validarJWT, refreshToken);
router.post('/crear-usuario', [validarJWT, esAdminTienda, esAdminTiendaSecundario], crearUsuario);

export default router;
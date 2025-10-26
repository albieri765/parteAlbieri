import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

/**
 * Genera un token JWT con los datos de autenticación del usuario.
 * 
 * @param {number} uid - Identificador único del usuario.
 * @param {number|null} tiendaId - Identificador único de la tienda a la que pertenece el usuario.
 * @param {string[]} roles - Roles del usuario.
 * @returns {Promise<string>} - Promesa que se resuelve con el token JWT generado.
 */
export const generarJWT = (uid, tiendaId = null, roles = []) => {
    return new Promise((resolve, reject) => {

        // 👇 usamos tiendaId en lugar de tienda_id
        const payload = { uid, tiendaId, roles };

        jwt.sign(payload, process.env.JWT_SECRET, {
            expiresIn: '4h' // Configura la expiración
        }, (err, token) => {
            if (err) {
                console.log(err);
                reject('No se pudo generar el token');
            } else {
                resolve(token);
            }
        });
    });
};

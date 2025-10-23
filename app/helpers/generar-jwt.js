import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

/**
 * Genera un token JWT con los datos de autenticación del usuario.
 * 
 * @param {number} uid - Identificador único del usuario.
 * @param {number|null} tienda_id - Identificador único de la tienda a la que pertenece el usuario.
 * @param {string[]} roles - Roles del usuario.
 * @returns {Promise<string>} - Promesa que se resuelve con el token JWT generado.
 */
export const generarJWT = (uid, tienda_id = null, roles = []) => {

    return new Promise((resolve, reject) => {

        const payload = { uid, tienda_id, roles };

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
}
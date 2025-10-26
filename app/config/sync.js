import db from './asociaciones.js'; // registra asociaciones entre modelos

/**
 * Sincroniza la base de datos con las definiciones de los modelos.
 * @param {Object} [options] - Opciones para la sincronización.
 * @param {boolean} [options.force=false] - Si es true, se eliminaron las tablas existentes y se recrean.
 * @returns {Promise<void>} - Promesa que se resuelve cuando se completa la sincronización.
 */
export async function syncDatabase({ force = false } = {}) {
    try {
        console.log(`Iniciando sync de la BD (force=${force})...`);
        // use "force" to drop & recreate tablas, "alter" to ajustar sin perder datos
        await db.sequelize.sync({ force: false, alter: !force });
        console.log('Sincronización completada.');
    } catch (err) {
        console.error('Error al sincronizar la base de datos:', err);
        throw err;
    }
}

// Si se ejecuta directamente: node sync.js [--force]
if (process.argv[1] && process.argv[1].endsWith('sync.js')) {
    const force = process.argv.includes('--force') || process.env.DB_SYNC_FORCE === 'true';
    syncDatabase({ force })
        .then(() => process.exit(0))
        .catch(() => process.exit(1));
}
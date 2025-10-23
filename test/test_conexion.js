import sequelize from '../app/config/db.js';

(async () => {
    try {
        await sequelize.authenticate();
        console.log('✅ Conexión establecida correctamente.');
    } catch (error) {
        console.error('❌ Error al conectar con la base de datos:', error);
    } finally {
        await sequelize.close();
    }
})();

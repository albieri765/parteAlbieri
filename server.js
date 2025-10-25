import express from 'express';
import cors from 'cors';
import 'dotenv/config';
import db from './app/config/asociaciones.js';
import authRoutes from './app/routes/auth.routes.js';
import tiendaRoutes from './app/routes/tienda.routes.js';
import productoRoutes from './app/routes/producto.routes.js';
import categoriaRoutes from './app/routes/categoria.routes.js';

const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/auth', authRoutes);
app.use('/tiendas', tiendaRoutes);
app.use('/productos', productoRoutes);
app.use('/categorias', categoriaRoutes);

const inicializarDB = async () => {
    try {
        // Sincroniza los modelos con la base de datos
        // force: true -> BORRA todo y recrea. Usar solo en desarrollo.
        // alter: true -> Intenta migrar los cambios.
        await db.sequelize.sync({ alter: true }); //
        console.log('✅ Base de datos sincronizada.');

        // --- Seeding de Roles (Paso inicial) ---
        const Rol = db.Role;
        const count = await Rol.count();
        if (count === 0) {
            console.log('No hay roles. Creando roles iniciales...');
            // Usa los roles que definiste en asociaciones.js
            await Rol.bulkCreate([
                { nombre: db.ROLES[0] },  // 'super_admin'
                { nombre: db.ROLES[1] },  // 'admin_tienda'
                { nombre: db.ROLES[2] },  // 'admin_tienda_secundario' 
                { nombre: db.ROLES[3] },  // 'user_tienda'
            ]);
            console.log('✅ Roles creados.');

            // Aquí deberías crear tu primer usuario Super Admin manualmente
            // (o tener una ruta de registro especial para ello)
        }

    } catch (error) {
        console.error('❌ Error al inicializar la base de datos:', error);
    }
}

app.listen(port, () => {
    console.log(`🚀 Servidor corriendo en http://localhost:${port}`);
    inicializarDB();
});
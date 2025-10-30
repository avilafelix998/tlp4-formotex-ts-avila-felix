import app from './app';
import { sequelize } from './core/database';
import './models';

const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log('[DB]: Conexión con la base de datos establecida correctamente.');

    await sequelize.sync({ alter: true }); 
    console.log('[DB]: Modelos sincronizados con la base de datos.');

    app.listen(PORT, () => {
      console.log(`[SERVER]: Servidor corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('[SERVER]: No se pudo iniciar el servidor:', error);
    process.exit(1);
  }
};

startServer();
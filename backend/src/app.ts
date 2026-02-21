import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { testConnection } from './config/database';
import authRoutes from './routes/auth.routes';
import empleadosRoutes from './routes/empleados.routes';
import categoriasRoutes from './routes/categorias.routes';
import productosRoutes from './routes/productos.routes';
import ventasRoutes from './routes/ventas.routes';

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Rutas
app.use('/api/auth', authRoutes);
app.use('/api/empleados', empleadosRoutes);
app.use('/api/categorias', categoriasRoutes);
app.use('/api/productos', productosRoutes);
app.use('/api/ventas', ventasRoutes);


// Ruta de prueba
app.get('/', (req: Request, res: Response) => {
  res.json({
    success: true,
    message: '🧸 API Juguetería Azul funcionando correctamente',
    timestamp: new Date().toISOString()
  });
});

// Ruta health
app.get('/health', async (req: Request, res: Response) => {
  try {
    await testConnection();
    res.json({
      success: true,
      message: 'Base de datos conectada correctamente',
      database: process.env.DB_NAME
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error al conectar con la base de datos'
    });
  }
});

// Iniciar servidor
const startServer = async () => {
  try {
    await testConnection();
    app.listen(PORT, () => {
      console.log('==========================================');
      console.log('🧸 Servidor Juguetería Azul iniciado');
      console.log(`🚀 Puerto: ${PORT}`);
      console.log(`📊 Base de datos: ${process.env.DB_NAME}`);
      console.log(`🌍 Entorno: ${process.env.NODE_ENV}`);
      console.log('==========================================');
    });
  } catch (error) {
    console.error('❌ Error al iniciar servidor:', error);
    process.exit(1);
  }
};

startServer();

export default app;
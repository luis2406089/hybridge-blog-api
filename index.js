// 1. Cargar variables de entorno (debe ir SIEMPRE primero)
require('dotenv').config({ silent: true });

// 2. Importar paquetes
const express = require('express');
const passport = require('passport');

// 3. Importar nuestra configuración de base de datos (modelos)
const db = require('./models');

// 4. Importar nuestras rutas (las crearemos en los siguientes pasos)
const authorsRouter = require('./routes/authors');
const postsRouter = require('./routes/posts');
const authRouter = require('./routes/auth');

// 5. Configurar la estrategia de autenticación
require('./config/passport');

// 6. Crear la app de Express
const app = express();
const PORT = process.env.PORT || 3000;

// 7. Middlewares (le dicen a Express cómo leer las peticiones)
app.use(express.json());
app.use(passport.initialize());

// 8. Ruta base (solo para probar que el servidor vive)
app.get('/', (req, res) => {
  res.json({ message: 'Bienvenido a la API de Hybridge Blog Posts' });
});

// 9. Conectamos cada grupo de rutas con su "prefijo" de URL
app.use('/api/authors', authorsRouter);
app.use('/api/posts', postsRouter);
app.use('/api', authRouter); // aquí van /api/signup, /api/login, /api/profile

// 10. Encender el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
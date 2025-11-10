import express from 'express';
import morgan from 'morgan';

//instancio express
const app = express();
const morgarnModule = morgan(':method :url :status :res[content-length] - :response-time ms');

//middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgarnModule); //logging de las peticiones al server

// middleware para todos los empleados
app.use('/api/empleado', EmpleadoRouter);

//exporto app
export default app;
// console.log("Hello mundo"); // Lo pusimos al primcipio para ver que funcionaba node index.js
// const express = require('express'); // Forma antigua de importar los modulos de express
import express from 'express'; //Para que funcione hay que ir al package.json y añadir "type": "module",
// import {pool} from './db.js'; como lo de ping lo pasa a routes index esto se pasa alli tambien.
//import employeesRoutes from './routes/employees.routes.js'; //COMENTAMOS LA V0 que usaba la base de empleados
import productosRoutes from './routes/productos.routes.js'; //AÑADIMOS PRODUCTOS DE MI DB TIENDA
import indexRoutes from './routes/index.routes.js';

import {PORT} from './config.js';

const app = express(); //cargamos express en una constante
app.use(express.json()); //IMPORTANTE PONER ESTO ANTES DE QUE LLEGUE A ROUTES
// app.get('/ping', (req, res) => res.send('pong')); //EJEMPLO QUE MANDA UN MENSAJE PARA PROBAR
/* ESTO LO PASA A ROUTES INDEX
app.get('/ping', async (req, res) => {
        const [result] = await pool.query('SELECT 1 + 1 AS result');
    res.json(result[0]);
    }     
); */  // esta es la mierda del video en el que cada paso que das algo falla
/*app.get('/ping', async (req, res) => {  //version de copilot
  try {
    const [rows] = await pool.query('SELECT 1 + 1 AS result;');
    res.json(rows);
  } catch (error) {
    console.error('Error en /ping:', error);
    res.status(500).json({ error: 'Error al consultar la base de datos' });
  }
});*/

/* Esto lo uso al principio, ahora importa de routes
app.get('/employees', (req, res) => res.send("get de empleados"));
app.post('/employees', (req, res) => res.send("post de empleados"));
app.put('/employees', (req, res) => res.send("put de empleados"));
app.delete('/employees', (req, res) => res.send("delete de empleados"));*/

app.use(indexRoutes);
app.use('/api/',productosRoutes);

/*Aqui crea una funcion middleware con req res y next para cuando pongamos una ruta que no existe personalizar la salida*/
app.use((req, res, next) => {
    res.status(404).json({
        message: 'La ruta API endpoint no existe.'
    })
})

app.listen(PORT); //le decimos que escuche en el puerto 3000 al principio luego usamos el valor importado de config que lee .env

console.log("Server running in port ", PORT);










import {Router} from 'express';
import {getProductos, postProductos, putProductos, deleteProducto, getProducto} from '../controllers/productos.controller.js';

const router = Router();

/* Aqui vamos a poner los metodos que antes teniamos en index
para que quede mas limpio el codigo.
router funciona igual que app 
app.get('/employees', (req, res) => res.send("get de empleados"));
app.post('/employees', (req, res) => res.send("post de empleados"));
app.put('/employees', (req, res) => res.send("put de empleados"));
app.delete('/employees', (req, res) => res.send("delete de empleados")); */

router.get('/productos', getProductos);
router.get('/productos/:id', getProducto);

router.post('/productos', postProductos); // CREATE

//router.put('/employees:id', putEmployees); // UPDATE
/*OJO CUIDAO despues de todo lo que hemos hecho ahora put no vale*/
router.patch('/productos/:id', putProductos); // es como PUT pero actualiza cosas parciales (lo podrias programar tu en controllers pero esto lo hace solo en teoria)

router.delete('/productos/:id', deleteProducto);

export default router;
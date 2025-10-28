import {Router} from 'express';
//import {pool} from '../db.js'; // Se añade a la ruta ../ porque sube un nivel y luego ya no se usa porque lo pasa al controller
import {ping} from '../controllers/index.controller.js'; 

const router = Router();

router.get('/ping', ping);   // no entiendo porque lo llama index y no ping

export default router;
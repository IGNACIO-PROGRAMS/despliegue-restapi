import {pool} from '../db.js'; //lo traemos aqui xq esta es la funcion que lo usa

export const ping = async (req, res) => {
        const [result] = await pool.query('SELECT "Si, funciona, eso esta bien." AS result;');
    res.json(result[0]);
    }     

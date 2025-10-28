import {pool} from '../db.js'

export const getProductos = async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM productos;')
        //res.send("get de empleados");
        res.json(rows);
    } catch (error) {
        return res.status(500).json({message: 'Algo fue mal.'})
    }
}

export const getProducto = async (req, res) => {
    try {
        console.log(req.params.id);
        const [rows] = await pool.query('SELECT * FROM productos WHERE id = ?;', [req.params.id]);
        //res.send([row]);
        if (rows.length <= 0 ) return res.status(404).json({
            message: 'No existe ese Id.'
        })
        res.json(rows[0])
    } catch (error) {
        return res.status(500).json({message: 'Algo fue mal.'})
    }
}

export const postProductos = async (req, res) => { //CREATE
        const {nombre, precio} = req.body;
    try {
        
        const [rows] = await pool.query('INSERT INTO productos (nombre, precio) VALUES (?, ?)', [nombre, precio])
        res.send({
            id: rows.insertId,
            nombre,
            precio,
            });

        //res.send("post de producto exitoso.");
    } catch (error) {
        return res.status(500).json({message: 'Algo fue mal.'})
    }    
};
/* OPCION DE CUANDO CREA PUT EN VEZ DE PATCH
export const putEmployees = async (req, res) => { //UPDATE
    const {id} = req.params;
    const {name, salary} = req.body;

    const [result] = await pool.query('UPDATE employee SET name = ?, salary = ? WHERE id = ?;', [name, salary, id]);

    console.log(result);

    if (result.affectedRows === 0) return res.status(404).json({
        message: 'No existe ese Id.'
    })

    const [rows] = await pool.query('SELECT * FROM employee WHERE id = ?', [id]);

    res.json(rows[0]);
};*/

export const putProductos = async (req, res) => { //UPDATE CON PATCH
        const {id} = req.params;
        const {nombre, precio, idcategoria} = req.body;    
    try { 
        const [result] = await pool.query('UPDATE productos SET nombre = IFNULL(?, nombre), precio = IFNULL(?, precio), idcategoria = IFNULL(?, idcategoria) WHERE id = ?;', [nombre, precio, idcategoria, id]);
        //const [result] = await pool.query('UPDATE productos SET name = IFNULL(?, nombre), precio = IFNULL(?, precio) WHERE id = ?;', [nombre, precio, id]);
        console.log(result);

        if (result.affectedRows === 0) return res.status(404).json({
            message: 'No existe ese Id.'
        })

        const [rows] = await pool.query('SELECT * FROM productos WHERE id = ?', [id]);

        res.json(rows[0]);
    } catch (error) {
        return res.status(500).json({message: 'Algo fue mal.'})
    }
};

export const deleteProducto = async (req, res) => {
    try {
        const [result] = await pool.query('DELETE FROM productos WHERE id = ?;', [req.params.id]);
        
        if (result.affectedRows <= 0) return res.status(404).json({
            message: 'No existe ese Id.'
        })
        
        //console.log(result);
        res.sendStatus(204);
    } catch (error) {
        return res.status(500).json({message: 'Algo fue mal.'})
    }
}

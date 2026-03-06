const pool = require("../config/db");

exports.obtenerProductos = async (req,res)=>{
    try{

        const result = await pool.query("SELECT * FROM productos");

        res.json(result.rows);

    }catch(error){
        res.status(500).json({error:"Error al obtener productos"});
    }
};


exports.crearProducto = async (req,res)=>{
    const {nombre,descripcion,precio} = req.body;

    try{

        const result = await pool.query(
            "INSERT INTO productos(nombre,descripcion,precio) VALUES($1,$2,$3) RETURNING *",
            [nombre,descripcion,precio]
        );

        res.json(result.rows[0]);

    }catch(error){
        res.status(500).json({error:"Error al crear producto"});
    }
};


exports.actualizarProducto = async (req,res)=>{

    const {id} = req.params;
    const {nombre,descripcion,precio} = req.body;

    try{

        const result = await pool.query(
            "UPDATE productos SET nombre=$1, descripcion=$2, precio=$3 WHERE id=$4 RETURNING *",
            [nombre,descripcion,precio,id]
        );

        res.json(result.rows[0]);

    }catch(error){
        res.status(500).json({error:"Error al actualizar"});
    }

};


exports.eliminarProducto = async (req,res)=>{

    const {id} = req.params;

    try{

        await pool.query("DELETE FROM productos WHERE id=$1",[id]);

        res.json({mensaje:"Producto eliminado"});

    }catch(error){
        res.status(500).json({error:"Error al eliminar"});
    }

};
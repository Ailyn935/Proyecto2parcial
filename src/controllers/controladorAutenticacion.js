const pool = require("../config/db");

const login = async (req,res)=>{

const {email,password} = req.body;

try{

const result = await pool.query(
"SELECT * FROM usuarios WHERE email=$1",
[email]
);

if(result.rows.length === 0){
return res.status(401).json({mensaje:"Usuario no encontrado"});
}

const usuario = result.rows[0];

if(usuario.password !== password){
return res.status(401).json({mensaje:"Contraseña incorrecta"});
}

res.json({
mensaje:"Login correcto",
rol: usuario.rol
});

}catch(error){

res.status(500).json({error:error.message});

}

};

module.exports = {login};
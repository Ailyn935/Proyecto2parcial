function verificarRol(rolesPermitidos){
return (req,res,next)=>{

const rol = req.user.rol;

if(!rolesPermitidos.includes(rol)){
return res.status(403).json({mensaje:"No autorizado"});
}

next();

};
}

module.exports = verificarRol;
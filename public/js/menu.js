const rol = localStorage.getItem("rol");
console.log("ROL:", rol);

const menuDiv = document.getElementById("menu");
const formCrear = document.getElementById("formCrear");

if(rol === "cliente"){
formCrear.style.display="none";
}

//cargar menu
async function cargarMenu(){

const response = await fetch("/api/productos");
const productos = await response.json();

menuDiv.innerHTML="";

productos.forEach(p=>{

menuDiv.innerHTML += `
<div class="card">

<h3>${p.nombre}</h3>
<p>$${p.precio}</p>

<div class="botones">

${rol==="admin" ? `
<button onclick="editarTaco(${p.id})">Editar</button>
<button onclick="eliminarTaco(${p.id})">Eliminar</button>
` : ""}

</div>

</div>
`;

});

}

//crear taco
async function crearTaco(){

const nombre = document.getElementById("nombre").value;
const precio = document.getElementById("precio").value;

await fetch("/api/productos",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({nombre,precio})
});

cargarMenu();

}

//eliminar taco
async function eliminarTaco(id){

await fetch("/api/productos/"+id,{
method:"DELETE"
});

cargarMenu();

}

//editar taco
async function editarTaco(id){

const nuevoNombre = prompt("Nuevo nombre del taco");

await fetch("/api/productos/"+id,{
method:"PUT",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({nombre:nuevoNombre})
});

cargarMenu();

}

function cerrarSesion(){

localStorage.removeItem("rol");

window.location.href="/interfaces/login.html";

}

cargarMenu();
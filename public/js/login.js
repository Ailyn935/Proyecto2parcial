/*document.getElementById("loginForm").addEventListener("submit", async function(e){

e.preventDefault();

const email = document.getElementById("email").value;
const password = document.getElementById("password").value;

const response = await fetch("/api/login",{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body: JSON.stringify({
email:email,
password:password
})

});

const data = await response.json();

if(data.rol === "admin"){
window.location.href="admin.html";
}

else if(data.rol === "empleado"){
window.location.href="empleado.html";
}

else if(data.rol === "cliente"){
window.location.href="cliente.html";
}

else{
document.getElementById("mensaje").innerText="Usuario o contraseña incorrectos";
}

});

*///

document.getElementById("loginForm").addEventListener("submit", async (e)=>{
e.preventDefault();

const email = document.getElementById("email").value;
const password = document.getElementById("password").value;

const response = await fetch("/api/login",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({email,password})
});

const data = await response.json();

if(data.rol){

//guardar rol
localStorage.setItem("rol",data.rol);

window.location.href="/interfaces/menu.html";

}else{

alert("Usuario o contraseña incorrectos");

}

});
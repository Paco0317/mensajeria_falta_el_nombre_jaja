let envios = JSON.parse(localStorage.getItem("envios")) || []

function generarGuia(){

let numero = envios.length + 1
return "MSG-" + numero.toString().padStart(4,"0")

}

function crearEnvio(){

let envio = {

guia: generarGuia(),
remitente: document.getElementById("remitente").value,
recogida: document.getElementById("recogida").value,
entrega: document.getElementById("entrega").value,
estado:"Pendiente"

}

envios.push(envio)

localStorage.setItem("envios", JSON.stringify(envios))

mostrarEnvios()

}

function mostrarEnvios(){

let tabla = document.getElementById("tablaEnvios")

tabla.innerHTML=""

envios.forEach(e=>{

tabla.innerHTML += `
<tr>
<td>${e.guia}</td>
<td>${e.remitente}</td>
<td>${e.entrega}</td>
<td>${e.estado}</td>
</tr>
`

})

}

mostrarEnvios()
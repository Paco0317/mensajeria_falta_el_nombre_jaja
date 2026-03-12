let reservas = JSON.parse(localStorage.getItem("reservas")) || []

function crearReserva(){

let reserva = {

id:"RES-"+(reservas.length+1).toString().padStart(3,"0"),
cliente:document.getElementById("clienteReserva").value,
telefono:document.getElementById("telefonoReserva").value,
direccion:document.getElementById("direccionReserva").value,
fecha:document.getElementById("fechaReserva").value,
hora:document.getElementById("horaReserva").value

}

reservas.push(reserva)

localStorage.setItem("reservas", JSON.stringify(reservas))

mostrarReservas()

}

function mostrarReservas(){

let tabla=document.getElementById("tablaReservas")

tabla.innerHTML=""

reservas.forEach(r=>{

tabla.innerHTML+=`

<tr>
<td>${r.id}</td>
<td>${r.cliente}</td>
<td>${r.fecha}</td>
<td>${r.hora}</td>

<td>
<button onclick="descargarPDF('${r.id}')">
PDF
</button>
</td>

</tr>

`

})

}

function descargarPDF(id){

const { jsPDF } = window.jspdf

let reserva = reservas.find(r=>r.id===id)

let doc = new jsPDF()

doc.setFontSize(18)
doc.text("Reserva de Mensajería",20,20)

doc.setFontSize(12)
doc.text("ID: "+reserva.id,20,40)
doc.text("Cliente: "+reserva.cliente,20,50)
doc.text("Teléfono: "+reserva.telefono,20,60)
doc.text("Dirección: "+reserva.direccion,20,70)
doc.text("Fecha: "+reserva.fecha,20,80)
doc.text("Hora: "+reserva.hora,20,90)

doc.save("reserva_"+reserva.id+".pdf")

}

mostrarReservas()
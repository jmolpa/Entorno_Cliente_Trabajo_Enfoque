// CARGAR CITAS AL INICIAR 
document.addEventListener("DOMContentLoaded", cargarCitas);

let citas = JSON.parse(localStorage.getItem("citas")) || [];
let idEdicion = null;

// GUARDAR CITA 
document.getElementById("formCita").addEventListener("submit", function(e){
    e.preventDefault();
    if(!validar()) return;

    const cita = {
        id: Date.now(), // Identificador único
        nombre: nombre.value,
        apellidos: apellidos.value,
        dni: dni.value,
        telefono: telefono.value,
        nacimiento: nacimiento.value,
        fechaCita: fechaCita.value,
        observaciones: observaciones.value
    };

    citas.push(cita);
    guardarLocal();
    imprimirTabla();
    this.reset();
});

// VALIDACIÓN 
function validar(){
    let valido = true;
    document.querySelectorAll(".error").forEach(e => e.textContent="");
    document.querySelectorAll("input,textarea").forEach(e => e.classList.remove("errorInput"));

    if(nombre.value.trim()==""){ error(nombre,"Campo obligatorio"); valido=false; }
    if(apellidos.value.trim()==""){ error(apellidos,"Campo obligatorio"); valido=false; }
    if(dni.value.trim()=="" || !/^[0-9XYZxyz]\d{7}[A-Za-z]$/.test(dni.value)){ error(dni,"DNI no válido"); valido=false; }
    if(isNaN(telefono.value) || telefono.value.trim()=="" ){ error(telefono,"Debe ser número"); valido=false; }
    if(!fechaCita.value){ error(fechaCita,"Seleccione fecha"); valido=false; }

    return valido;
}

function error(campo,msg){
    campo.classList.add("errorInput");
    campo.nextElementSibling.textContent = msg;
}

// TABLA
function imprimirTabla(){
    const tabla = document.getElementById("tablaCitas");
    tabla.innerHTML="";

    if(citas.length==0){
        tabla.innerHTML = `<tr id="vacio"><td colspan="8">Dato vacío</td></tr>`;
        return;
    }

    citas.forEach((c,i)=>{
        tabla.innerHTML += `
        <tr>
            <td>${i+1}</td>
            <td>${c.nombre}</td>
            <td>${c.apellidos}</td>
            <td>${c.dni}</td>
            <td>${c.telefono}</td>
            <td>${c.fechaCita}</td>
            <td>${c.observaciones}</td>
            <td>
                <button onclick="editar(${c.id})">Editar</button>
                <button onclick="eliminar(${c.id})">Eliminar</button>
            </td>
        </tr>`;
    });
}

// GUARDAR EN LOCALSTORAGE
function guardarLocal(){
    localStorage.setItem("citas", JSON.stringify(citas));
}

// ELIMINAR
function eliminar(id){
    citas = citas.filter(c=>c.id!==id);
    guardarLocal();
    imprimirTabla();
}

// EDITAR 
function editar(id){
    const cita = citas.find(c=>c.id===id);
    idEdicion = id;
    nombre.value = cita.nombre;
    apellidos.value = cita.apellidos;
    dni.value = cita.dni;
    telefono.value = cita.telefono;
    nacimiento.value = cita.nacimiento;
    fechaCita.value = cita.fechaCita;
    observaciones.value = cita.observaciones;

    document.getElementById("btnGuardar").classList.add("oculto");
    document.getElementById("btnActualizar").classList.remove("oculto");
}

// ACTUALIZAR
document.getElementById("btnActualizar").addEventListener("click",()=>{
    if(!validar()) return;

    const cita = citas.find(c=>c.id===idEdicion);
    cita.nombre = nombre.value;
    cita.apellidos = apellidos.value;
    cita.dni = dni.value;
    cita.telefono = telefono.value;
    cita.nacimiento = nacimiento.value;
    cita.fechaCita = fechaCita.value;
    cita.observaciones = observaciones.value;

    guardarLocal();
    imprimirTabla();
    document.getElementById("formCita").reset();

    document.getElementById("btnGuardar").classList.remove("oculto");
    document.getElementById("btnActualizar").classList.add("oculto");
});

function cargarCitas(){
    imprimirTabla();
}

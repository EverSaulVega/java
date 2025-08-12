alert("Bienvenido a Servicios Técnicos Vega");

confirm ('Desea agendar un servicio?');

//* Registo de Variables
let registroAgenda = [];

let nombre;


for (; !nombre;) {
    nombre = prompt("Ingresa tu nombre");
}



confirm(
    "Selecciona que servicio deseas agendar " + nombre + " presione 'aceptar' para continuar." 
);

//* Agregamos por medio de prompt e ingresamos los datos para la agenda del servicio
function ingresoDeDatos() {
    fecha = prompt("Ingrese la Fecha deseade de la visita del Tecnico.");
    hora = parseFloat(prompt("Ingrese la Hora deseada de su visita."));
    servicios = parseFloat(prompt("Que tipo de servicio requiere, Revisión - Reparación - Instalación -."));
};

let continuar = true;

while (continuar) {
    ingresoDeDatos();

    registroAgenda.push( {
        fecha: fecha,
        hora: hora,
        servicios: servicios,
    });

    continuar = confirm("Quieres agendar otro servicio?");
}

//*Imprimimos por consola la agenda que ingreso el cliente
console.log("Agenda de servicios", registroAgenda);
"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const calcularEdad = (fechaNacimiento) => {
    const hoy = new Date();
    const nacimiento = new Date(fechaNacimiento);
    let edad = hoy.getFullYear() - nacimiento.getFullYear();
    const mesActual = hoy.getMonth();
    const mesNacimiento = nacimiento.getMonth();
    const diaActual = hoy.getDay();
    const diaNacimiento = nacimiento.getDay();
    //Si es que aun no cumple años 
    if (mesActual < mesNacimiento || (mesActual === mesNacimiento && diaActual < diaNacimiento)) {
        edad--;
    }
    return edad;
};
const edad = calcularEdad("2001-08-08");
console.log(edad);
//# sourceMappingURL=main.js.map
const  calcularEdad = (fechaNacimiento: string):number => {
    const hoy: Date = new Date();
    const nacimiento: Date = new Date (fechaNacimiento);

    let edad: number = hoy.getFullYear() - nacimiento.getFullYear();

    const mesActual = hoy.getMonth();
    const mesNacimiento = nacimiento.getMonth();

    const diaActual = hoy.getDay();
    const diaNacimiento = nacimiento.getDay();

    //Si es que aun no cumple años 

    if (mesActual < mesNacimiento || (mesActual === mesNacimiento && diaActual < diaNacimiento)){
        edad --;
    }

    return edad;
};

const edad = calcularEdad("2001-08-08");
console.log(edad);
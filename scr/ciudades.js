/* Array de ciudades ingresadas por el teclado */

import * as util from "./utilidades.js";

const main = () => {
    //Definir variables
    const ciudades = [];
    //Aviso de ciudades agregadas
    const aviso = [
        'primera',
        'segunda',
        'tercera',
        'cuarta',
        'quinta',
        'sexta',
    ]

    let ciudad = '';
    const nroCiudades = 6; // Esta variable almacenara el numero de ciudades.

    util.encabezado(`Ingreso de ciudades`, 50);
    // Aqui se ingresan los datos, que son las ciudades
    for (let i = 0; i < nroCiudades; i++) {
        ciudad = util.leertexto(`Ingrese la ${aviso[i]} ciudad`, `ciudad`)
        ciudades.push(ciudad)
    }
    verCiudades(ciudades, `Mostrar ciudades`, 50);
    

    
    ciudades.sort()
    verCiudades(ciudades, `ciudades ordenadas ascendentemente`, 50)
    ciudades.sort((a,b) => b.localeCompare(a))
    verCiudades(ciudades, `ciudades ordenadas ascendentemente`, 50)

    
}

const verCiudades = (ciudades, titulo = '', largo = 0) =>{
    util.encabezado(titulo, largo);
    ciudades.forEach((ciudad) => console.log(`La ciudad es ${ciudad}`));
}


main()
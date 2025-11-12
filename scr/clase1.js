//Una funcion para sumar numeros

const sumar = (nm1 ,nm2)=>{
    let sumar = nm1 + nm2;
    return sumar
}

console.log(sumar(1,10));

class Perro{
    constructor(nombre, edad, juguete){
        this.nombre = nombre;
        this.edad = edad;
        this.juguete = juguete;
    }
    mostrarPerro(){
        return `Este gran perro se llama ${this.nombre}, su edad es ${this.edad} y su juguete favorito es un ${this.juguete}`
    }
}

let falak = new Perro("Falak", 24, "pato")

console.log(falak.mostrarPerro())


function pedirNombre(){
    let dato = prompt("Cual es tu nombre??: ")
    return dato
}

pedirNombre()
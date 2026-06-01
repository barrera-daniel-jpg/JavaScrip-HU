//Task N°1
console.log("======= Task N°1 =======");
let  productosDeLocal = {
    herramienta1 : {Nombre: "Martillo", Precio: 500, id: 10},
    herramienta2 : {Nombre: "Destornillador", Precio: 300, id: 11},
    herramienta3 : {Nombre: "Llave Inglesa", Precio: 700, id: 12},
    herramienta4 : {Nombre: "Sierra", Precio: 1000, id: 13},
    herramienta5 : {Nombre: "Taladro", Precio: 1500, id: 14}
}
// Verificacion
console.log("Verificacion Task N°1:");
console.log("Claves:", Object.keys(productosDeLocal.herramienta1)); // Devuelve un array con las claves del objeto
console.log("Valores:", Object.values(productosDeLocal.herramienta1)); // Devuelve un array con los valores del objeto
console.log("Entradas:", Object.entries(productosDeLocal.herramienta1)); // Devuelve un contiene una clave y su valor correspondientea

console.log("Claves:", Object.keys(productosDeLocal.herramienta2));
console.log("Valores:", Object.values(productosDeLocal.herramienta2));
console.log("Entradas:", Object.entries(productosDeLocal.herramienta2));

console.log("Claves:", Object.keys(productosDeLocal.herramienta3));
console.log("Valores:", Object.values(productosDeLocal.herramienta3));
console.log("Entradas:", Object.entries(productosDeLocal.herramienta3));

//Task N°2
console.log("======= Task N°2 =======");
const numeros = new Set([10,20,30,20,10,40]);

numeros.add(50);         
console.log("El numero 20 esta presente en el Set?:", numeros.has(20)); // Devuelve true, ya que el numero 20 esta presente en el Set
numeros.delete(30); // Elimina el numero 30 del Set
console.log("El numero de elementos en el Set es:", numeros.size); // Devuelve el numero de elementos en el Set
console.log("Verificacion Task N°2:");
for (const n of numeros) {
console.log(n);
}
numeros.clear(); // Elimina todos los elementos del Set
console.log("El numero de elementos en el Set despues de clear es:", numeros.size); // Devuelve 0, ya que el Set esta vacio

//Task N°3
console.log("======= Task N°3 =======");

let Productos = new Map();

Productos.set({Nombre: "Martillo", Precio: 500});  // Agrega un nuevo producto al Map, con el nombre del producto como clave y su precio como valor
Productos.set({Nombre: "Destornillador", Precio: 300});
Productos.set({Nombre: "Llave Inglesa", Precio: 700});
Productos.set({Nombre: "Sierra", Precio: 1000});
Productos.set({Nombre: "Taladro", Precio: 1500});

// Verificacion
console.log("El numero de pares de la collecion es:", Productos.size); // Devuelve el numero de pares de la collecion
Productos.delete({Nombre: "Sierra", Precio: 1000}); // Elimina el producto con el nombre "Sierra" del Map
console.log("El producto sierra exisrte en el Map?:", Productos.has({Nombre: "Sierra", Precio: 1000})); // Devuelve false, ya que el producto "Sierra" ha sido eliminado del Map

//Task N°4
console.log("======= Task N°4 =======");
// Verificacion For...of
for (const [clave, valor] of Productos) {
    console.log("Clave:", clave, "Valor:", valor);
} // Itera sobre el Map utilizando un bucle for...of, imprimiendo cada clave y su valor correspondiente

// Verificacion For...in
const auto = { marca: "Toyota", año: 2022, color: "blanco" };
for (const clave in auto) {
    console.log(`${clave}: ${auto[clave]}`); } // Itera sobre las propiedades del objeto auto utilizando un bucle for...in, imprimiendo cada clave y su valor correspondiente

// Verificacion forEach
const precios = [100, 200, 300];
precios.forEach((precio, indice) => {
console.log(`Producto ${indice + 1}: $${precio}`);
}); // Itera sobre el array precios utilizando el método forEach, imprimiendo el índice y el valor de cada elemento del array

//Task N°5
console.log("======= Task N°5 =======");
let Verduras = {
    Verdura1: {Nombre: "Lechuga", Precio: 50, id: 1},
    Verdura2: {Nombre: "Tomate", Precio: 30, id: 2},
    Verdura3: {Nombre: "Zanahoria", Precio: 20, id: 3},
    Verdura4: {Nombre: "Cebolla", Precio: 40, id: 4},
    Verdura5: {Nombre: "Pimiento", Precio: 60, id: 5},
    Verdura6: {Nombre: "Pepino", Precio: 25, id: "Hola"} // Agrega una nueva verdura al objeto Verduras, con un id que no es un numero
}

function validarVerdura(verdura) {
    if (verdura.Precio > 40) {
        return "una verdura cara";
    } else {
        return "una verdura barata";
    } // La función validarVerdura toma un objeto verdura como argumento y verifica si su precio es mayor a 40. Si es así, devuelve "La verdura es cara", de lo contrario, devuelve "La verdura es barata"
}

// Verificacion
console.log("La lechuga es:", validarVerdura(Verduras.Verdura1));
console.log("El tomate es:", validarVerdura(Verduras.Verdura2));

function validarId(verdura) {
    if (typeof verdura.id === "number") {
        return "Si, el id es valido";
    } else {
        return "No, el id no es valido";
    }
} // La función validarId toma un objeto verdura como argumento y verifica si su id es de tipo numero. Si es así, devuelve "El id es valido", de lo contrario, devuelve "El id no es valido"

// Verificacion
console.log("El id de la lechuga es valido?:", validarId(Verduras.Verdura1));
console.log("El id del pepino es valido?:", validarId(Verduras.Verdura6));
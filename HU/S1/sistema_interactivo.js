    //Entrada de datos
    const nombreCompleto = prompt("Ingrese el nombre completo: ")
    let edadUsuaio = prompt("Ingrese su edad: ")

    //Condicion de las variables 
    let edad = Number(edadUsuaio)

    //Condicion si es mayor de edad
    if (isNaN(edad) || edadUsuaio.trim() === "") {
        console.error("Error: Por favor, ingresa una edad válida en números.");
        alert("Error: Por favor, ingresa una edad válida en números.");
    } 

    else {
        //Mensaje si el usuario es menor de edad
        if (edad < 18) {
            const mensajeMenor = `Hola ${nombreCompleto}, eres menor de edad. ¡Sigue aprendiendo y disfrutando del código!`;
            alert(mensajeMenor);
        //Mensaje si el usuario es mayor de edad
        } else {

            const mensajeMayor = (`Hola ${nombreCompleto}, eres mayor de edad. ¡Prepárate para grandes oportunidades en el mundo de la programación!`)       
            alert(mensajeMayor);
        }
    }


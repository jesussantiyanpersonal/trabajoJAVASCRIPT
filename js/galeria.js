/*
    Los datos de la galería dinámica los voy a obtener de un json. Con ello
    facilito el añadir/borrar/modificar los productos sin tocar el código,
    además facilitará el añadir el número de puntos necesarios y que indican
    en que producto nos encotramos del total, según el número de productos 
    que haya
*/

fetch("./../data/carretera.json")
//Obtendo los datos del json y llamo a la función que trabajará con ellos
    .then(respuesta => respuesta.json())
    .then(datos =>{
        carrusel(datos);
    })
    .catch(error =>{
        console.error("Error cargando el archivo json", error);
    });

function carrusel(datos){
//ESta función creará la galería dinámica y nos permitirá moverlos por ella
    let carretera = datos;//Array con los datos
    let totalProductos = carretera.length; //Número total de productos
    let indiceActual = 0;//Indice del producto que se muestra en cada momento

    const numero = document.getElementById ("numero-carretera");
    const imagen = document.getElementById ("imagen-carretera");
    const texto = document.getElementById ("texto-carretera");
    const antes = document.getElementById ("antes-carretera");
    const despues = document.getElementById ("despues-carretera");
    const puntos = document.getElementById ("puntos-carretera");
    
    function actualizarImagen(){
    //Función para actualizar los datos de cada producto en la galería
        numero.innerHTML = `${indiceActual + 1}/${totalProductos}`;
        imagen.src = carretera[indiceActual].img;
        texto.innerHTML = carretera[indiceActual].modelo;
    }

    function actualizarPuntos (){
    //Función para actulizar el color de los puntos
        puntosArray.forEach ((punto, indice) => {
            if(indice === indiceActual){
                punto.classList.add("activo-carretera");
            }else{
                punto.classList.remove("activo-carretera");
            }
        });
    }

    //Creamos los puntos, tantos como productos haya
    carretera.forEach(() => { 
        const punto = document.createElement ("div");
        punto.classList.add("punto-carretera");
        puntos.appendChild(punto);
    });

    //Una vez creado los puntos los rescatamos en un array
    const puntosArray = document.querySelectorAll(".punto-carretera");

    //Empezamos colocando la primera imagen en la galería y marcamos el primer punto
    actualizarImagen();
    actualizarPuntos();
    
    antes.addEventListener("click", () => {
    //Evento para colocar el producto anterior, o el último si el actual es el primero
        indiceActual = (indiceActual - 1  + totalProductos) % totalProductos;
        actualizarImagen();
        actualizarPuntos();
    });

    despues.addEventListener("click", () => {
    //Producto para poner el siguiente producto, o el primero si el actual es el último
       indiceActual = (indiceActual + 1) % totalProductos;
       actualizarImagen();
       actualizarPuntos();
    });
}


/*-----------GALERIA PARA BICICLETAS DE MONTAÑA---------------------*/

fetch("./../data/montana.json")
//Obtendo los datos del json y llamo a la función que trabajará con ellos
    .then(respuestaMontana => respuestaMontana.json())
    .then(datosMontana =>{
        carruselMontana(datosMontana);
    })
    .catch(error =>{
        console.error("Error cargando el archivo json", error);
    });

function carruselMontana(datosMontana){
//ESta función creará la galería dinámica y nos permitirá moverlos por ella
    let montana = datosMontana;//Array con los datos
    let totalProductosMontana = montana.length; //Número total de productos
    let indiceActualMontana = 0;//Indice del producto que se muestra en cada momento

    const numeroMontana = document.getElementById ("numero-montana");
    const imagenMontana = document.getElementById ("imagen-montana");
    const textoMontana = document.getElementById ("texto-montana");
    const antesMontana = document.getElementById ("antes-montana");
    const despuesMontana = document.getElementById ("despues-montana");
    const puntosMontana = document.getElementById ("puntos-montana");
    
    function actualizarImagenMontana(){
    //Función para actualizar los datos de cada producto en la galería
        numeroMontana.innerHTML = `${indiceActualMontana + 1}/${totalProductosMontana}`;
        imagenMontana.src = montana[indiceActualMontana].img;
        textoMontana.innerHTML = montana[indiceActualMontana].modelo;
    }

    function actualizarPuntosMontana(){
    //Función para actulizar el color de los puntos
        puntosArrayMontana.forEach ((punto, indice) => {
            if(indice === indiceActualMontana){
                punto.classList.add("activo-montana");
            }else{
                punto.classList.remove("activo-montana");
            }
        });
    }

    //Creamos los puntos, tantos como productos haya
    montana.forEach(() => { 
        const puntoMontana = document.createElement ("div");
        puntoMontana.classList.add("punto-montana");
        puntosMontana.appendChild(puntoMontana);
    });

    //Una vez creado los puntos los rescatamos en un array
    const puntosArrayMontana = document.querySelectorAll(".punto-montana");

    //Empezamos colocando la primera imagen en la galería y marcamos el primer punto
    actualizarImagenMontana();
    actualizarPuntosMontana();
    
    antesMontana.addEventListener("click", () => {
    //Evento para colocar el producto anterior, o el último si el actual es el primero
        indiceActualMontana = (indiceActualMontana - 1  + totalProductosMontana) % totalProductosMontana;
        actualizarImagenMontana();
        actualizarPuntosMontana();
    });

    despuesMontana.addEventListener("click", () => {
    //Producto para poner el siguiente producto, o el primero si el actual es el último
       indiceActualMontana = (indiceActualMontana + 1) % totalProductosMontana;
       actualizarImagenMontana();
       actualizarPuntosMontana();
    });
}
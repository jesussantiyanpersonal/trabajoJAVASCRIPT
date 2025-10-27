/*
    Voy a cargar los diferentes productos desde un archivo json, de esta forma
    si hay que añadir/cambiar productos o modificar precios, será mucho más 
    cómodo y producirá menos erroes realizarlo desde el fichero json, pues se 
    modificaría este sin tener que tocar el código
*/
const producto = document.getElementById ("producto");

fetch("./../data/productos.json")
    .then(respuesta => respuesta.json())
    .then(datos => {
        datos.forEach(elemento => {
        //Si no hay problemas al cargar el json, se van añadiendo los productos al desplegable
            producto.innerHTML += `
                <option value="${elemento.precio}">${elemento.nombre}. Precio ${elemento.precio}.</option>
            `
        })     
    })
    .catch (error => {
    //Si se produce algún error al cargar el json, se pone un aviso en el desplegable
        producto.innerHTML =`<option>Error al cargar los productos</option>`;
    })


function validarDatos(){
/*
    Esta función valida los datos. 
    Si hay errores lanza un mensaje diciendo cuales son.
    No controlo si los campos están vacíos, pues ya lo hacen HTML 
*/

/*--------------VALIDAR LOS DATOS DE CONTACTO------------------------*/

    //Primero recojo los "Datos de contacto" quitandole los espacios en blanco al principio y al final
    const nombre = document.getElementById ("nombre").value.trim();
    const apellidos = document.getElementById ("apellidos").value.trim();
    const tel = document.getElementById ("tel").value.trim();
    const email = document.getElementById ("email").value.trim();

    //Expresiones regulares para controlar los datos introducidos en cada campo
    const expRegNombre = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]{3,15}$/;
    const expReApellidos = /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]{3,40}$/;
    const expRegTel = /^(6|7|9)[0-9]{8}$/;
    const expRegEmail = /^\w+(\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,4})+$/;

    //Mensaje a mostrar en caso de existir errores. Para empezar lo doy porque todo es correcto
    let mensaje = "ERRORES ENCONTRADOS\n\n";
    let correcto = true;

    /*
        Se examina cada campo. Si hay error se añade al mensaje que se mostrará al final y la 
        variable correcto se pone a false. Si no hay error, se pone en el campo el valor sin 
        espacios en blanco al principio y final, por si los hubiese, para que al envair el 
        formulario se envíe el dato sin esos espacios*/

    if (!expRegNombre.test(nombre)){ //Validación del campo nombre
        mensaje += "\nError en nombre: debe de tener entre 3 y 15 caracteres.\n";
        correcto =false;
    }else{
        document.getElementById("nombre").value = nombre;
    }

    if (!expReApellidos.test(apellidos)){ //Validación del campo apellidos
        mensaje += "\nError en apellidos: debe de tener entre 3 y 40 caracteres.\n";
        correcto =false;
    }    else{
        document.getElementById("apellidos").value = apellidos;
    }

    if (!expRegTel.test(tel)){ //Validación del teléfono
        mensaje += "\nError en teléfono: debe de tener 9 dígitos numéricos y emprezar por 6, 7 o 9.\n";
        correcto =false;
    }else{
        document.getElementById("tel").value = tel;
    }

    if (!expRegEmail.test(email)){ //Validación del correo electrónico
        mensaje += "\nError en email: formato incorrecto.";
        correcto = false;
    }else{
        document.getElementById("email").value = email;
    }

    //Fin del analisos de los datos de contacto.


    /*---VALIDA QUE SE HAYA ELEGIDO UN PRODUCTO Y UN PLAZO DE ENTREGA---*/

    if (document.getElementById("producto").value === "0"){
        mensaje += "\nDebes elegir un producto.\n";
        correcto = false;
    }

    //En el plazo de entrega, HTML controla que el valor introducido esté entre el mínimo y el máximo



    /*---------------ACEPTACIÓN DE CONDICIONES------------*/

    if (!document.getElementById ("condiciones").checked){//Compruebo que las conciciones de envío estén seleccionadas
        mensaje += "\nDebes aceptar las condiciones"
    }

    //Si hay errores se comunica con un mensaje, en caso contrario se devuelve que es correcto
    if (!correcto){
        alert (mensaje);
    }else{
        return correcto;
    }
}


function calcularPresupuesto(){
/*
    Esta función calcula el presupuesto según los valores elegidos por el usuario
*/
    let presupuesto = 0; //Variable para ir calculando el total del presupuesto
    
    //Sumo el valor del producto elegido
    presupuesto += parseFloat(document.getElementById("producto").value);

    //Aplico el descuento correspondiente
    let entrega = parseFloat(document.getElementById("entrega").value);

    if (entrega >= 3 && entrega <= 15){
        presupuesto -= presupuesto * parseInt(document.getElementById("entrega").value)/100;
    }

    //Aplico los extras elegidos
    if (document.getElementById("montada").checked){ //Montaje de la bicicleta
        presupuesto += 75;
    }

    if (document.getElementById("metalizada").checked){ //Si quiere color metalizado
        presupuesto += 25;
    }

    if (document.getElementById("carbono").checked){ //Si la quiere de fibra de carbono
        presupuesto += 50;
    }

    if (document.getElementById("delantero").checked){ //Si quiere un faro delantero
        presupuesto += 15;
    }

    if (document.getElementById("trasero").checked){ //Si quiere un faro trasero
        presupuesto += 10;
    }

    //Añado el total con dos decimales a la casilla "presupuesto"
    document.getElementById("presupuesto").value = presupuesto.toFixed(2);
}


function validar(evento){
/*
    Función que se ejecuta cuando se intenta enviar el formulario
*/
    evento.preventDefault(); //Evitamos que se envíe para comprobar los datos
    if (validarDatos()){ //Comprobación de los datos
        //Si el flujo llega aquí es porque los datos son correctos y se envía el formulario
        document.formulario.submit();
        alert ("Datos enviados");
    }
}

//Manejador de evento para cuando se vaya a enviar el formulario
document.getElementById ("formulario").addEventListener("submit", validar);

/*---MANEJADORES DE EVENTOS PARA QUE SE ACTUALICE EL PRESUPUESTO EN FUNCIÓN DE LO ELEGIDO---*/

//Manejador de evento para cuando se cambia el valor del producto
document.getElementById("producto").addEventListener("change", function(){
/*
    Mientras no haya ningún producto elegido todo estará desactivado, pero cuando se elija alguno
    todas las opciones se activarán*/

    const producto = parseFloat(document.getElementById("producto").value);
    if (producto != 0){
        document.getElementById("entrega").disabled = false;
        document.getElementById("montada").disabled = false;
        document.getElementById("metalizada").disabled = false;
        document.getElementById("carbono").disabled = false;
        document.getElementById("delantero").disabled = false;
        document.getElementById("trasero").disabled = false;
        
    }else{
        document.getElementById("entrega").disabled = true;
        document.getElementById("entrega").value = "";
        document.getElementById("montada").disabled = true;
        document.getElementById("montada").checked = false;
        document.getElementById("metalizada").disabled = true;
        document.getElementById("metalizada").checked = false;
        document.getElementById("carbono").disabled = true;
        document.getElementById("carbono").checked = false;
        document.getElementById("delantero").disabled = true;
        document.getElementById("delantero").checked = false;
        document.getElementById("trasero").disabled = true;
        document.getElementById("trasero").checked = false;
    }
    calcularPresupuesto(); //Actualizamos el presupuesto
});

//Manejador de evento para cuando se cambia el valor del plazo de entrega
document.getElementById("entrega").addEventListener("change", calcularPresupuesto);

//Manejador de evento para cuando se cambia el valor de "montada"
document.getElementById("montada").addEventListener("change", function(){
    let presupuesto = parseFloat(document.getElementById("presupuesto").value);

    if (document.getElementById("montada").checked){//Estaba deseleccionada y se ha seleccionado
         document.getElementById("presupuesto").value = (presupuesto + 75).toFixed(2);
    }else{ //Estaba selecionada y se ha deseleccionado
        document.getElementById("presupuesto").value = (presupuesto - 75).toFixed(2);
    }
});

//Manejador de evento para cuando se cambia el valor de "metalizada"
document.getElementById("metalizada").addEventListener("change", function(){
    let presupuesto = parseFloat(document.getElementById("presupuesto").value);

    if (document.getElementById("metalizada").checked){//Estaba deseleccionada y se ha seleccionado
         document.getElementById("presupuesto").value = (presupuesto + 25).toFixed(2);
    }else{ //Estaba selecionada y se ha deseleccionado
        document.getElementById("presupuesto").value = (presupuesto - 25).toFixed(2);
    }
});

//Manejador de evento para cuando se cambia el valor de "carbono"
document.getElementById("carbono").addEventListener("change", function(){
    let presupuesto = parseFloat(document.getElementById("presupuesto").value);

    if (document.getElementById("carbono").checked){//Estaba deseleccionada y se ha seleccionado
         document.getElementById("presupuesto").value = (presupuesto + 50).toFixed(2);
    }else{ //Estaba selecionada y se ha deseleccionado
        document.getElementById("presupuesto").value = (presupuesto - 50).toFixed(2);
    }
});

//Manejador de evento para cuando se cambia el valor de "delantero"
document.getElementById("delantero").addEventListener("change", function(){
    let presupuesto = parseFloat(document.getElementById("presupuesto").value);

    if (document.getElementById("delantero").checked){//Estaba deseleccionada y se ha seleccionado
         document.getElementById("presupuesto").value = (presupuesto + 15).toFixed(2);
    }else{ //Estaba selecionada y se ha deseleccionado
        document.getElementById("presupuesto").value = (presupuesto - 15).toFixed(2);
    }
});

//Manejador de evento para cuando se cambia el valor de "trasero"
document.getElementById("trasero").addEventListener("change", function(){
    let presupuesto = parseFloat(document.getElementById("presupuesto").value);

    if (document.getElementById("trasero").checked){//Estaba deseleccionada y se ha seleccionado
         document.getElementById("presupuesto").value = (presupuesto + 10).toFixed(2);
    }else{ //Estaba selecionada y se ha deseleccionado
        document.getElementById("presupuesto").value = (presupuesto - 10).toFixed(2);
    }
});
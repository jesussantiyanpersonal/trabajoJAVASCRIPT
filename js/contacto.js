let opciones = {
    enableHighAccuracy: true,
    timeout: 5000,
    maximunAge: 0
}

if (navigator.geolocation){//Estñan disponibles los servicios de geolocalización?

    //Calcula la posición actual de quien visualiza la página web
    navigator.geolocation.getCurrentPosition(exito, error, opciones);

}else{//No están disponibles los servicios de geolocalización
    alert("Los servicios de geolocalización no stán disponibles");
}

function exito(posicion){
//El usuario ha permitido su geolicalización y se le da la ruta a seguir para llegar el negocio

    //Obtenemos las coordenadas del usuario
    let latitud = posicion.coords.latitude;
    let longitud = posicion.coords.longitude;

    //Creamos el mapa
    let mapa = L.map("mapa",{
        center:[latitud, longitud],
        zoom: 12
    })

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {attribution: 'Mi mapa'}).addTo(mapa);

    //Calculamos la ruta
    let control = L.Routing.control({
        waypoints:[
            L.latLng(latitud, longitud),//Incio de la ruta. Ubicación del usuario que visita la página
            L.latLng(38.988623,-3.928613)//Fin de la ruta. Ubicación del negocio
        ],
        language: "es"//Para que las instrucciones de la ruta estén en español (por defecto salen en inglés)
    }).addTo(mapa);
}

function error(){
//El usuario no ha permitido su geolicalización, por lo que coloca un mapa con la localización del negocio

    //Crear mapa
    let mapa = L.map('mapa').setView([38.988623,-3.928613], 18);

    L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {attribution: 'Mi mapa'}).addTo(mapa);

//Crear icono
    let icono = L.icon({
        iconUrl: "./../images/bici-icono.svg",
        iconSize: [38, 38]
    });

//Crear la marca y añadir icono
    let marca = L.marker([38.988623,-3.928613], {icon: icono});


//Añadir un ToolTip
    marca
        .bindTooltip ("<img src='./../images/contacto/fachada.jpg' width='100' height='100'><h3>Bicicletas MG</h3><p>Calle Rosa, 2<br>13003 C. Real</p>")
        .openTooltip()
        .addTo(mapa);


//Crear y añadir un PopUp
    let popup = L.popup().setLatLng([38.988623,-3.928613]).setContent("<img src='./../images/contacto/fachada.jpg' width='100' height='100'><h3>Bicicletas MG</h3><p>Calle Rosa, 2<br>13003 C. Real</p>");

    marca
        .bindPopup(popup)
        //.openPopup()
        .addTo(mapa);
}
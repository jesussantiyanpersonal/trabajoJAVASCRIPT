
/*
	En la penúltima serción, la tercera, se muestran las ofertas de la
	semana. También cargo los datos desde un fichero json para facilitar
	que se puedan cambiar sin tocar el código.
	En esta parte, aunque supongo que no será muy "ortodoxo", el HTML 
	también lo incluyo en los datos del propio json para que sea más 
	legible el código JavaSecript
*/
const ofertas = document.getElementById ("ofertas");

	fetch("./data/ofertas.json")
		.then(respuesta => respuesta.json())
		.then(datos => {
		//Si no hay problemas al cargar el json se introducen los datos
			datos.forEach(oferta =>{
				ofertas.innerHTML += `<div>
					<img src="${oferta.imagen}" alt="${oferta.nombre}" width="${oferta.anchura}" height="${oferta.altura}">
					<p class="leyenda">
						${oferta.precioAnterior}
						${oferta.precioActual}
					<p></div>
			`
			})
		})
		.catch(err =>{
		//Si existe algún error se avisa
			ofertas.innerHTML = "Error al cargar los datos";
		})

/*
	En la úttima sección cargo datos desde un archvio json simulando
	clientes de la tienda
*/
const clientes = document.getElementById ("clientes");

fetch("https://jsonplaceholder.typicode.com/users")
    .then(respuesta => respuesta.json())
    .then(datos => {
        datos.forEach(cliente => {
        //Si no hay problemas al cargar el json, se van añadiendo los productos al desplegable
            clientes.innerHTML +=
			`<p><span class="negrita">Nombre:</span> ${cliente.name}. ` + 
			`<span class="negrita">Ciudad:</span> ${cliente.address.city}. ` + 
			`<span class="negrita">Email:</span> ${cliente.email}.</p>`
        })  
    })
    .catch (error => {
    //Si se produce algún error al cargar el json, se pone un aviso en el desplegable
        clientes.innerHTML =`<option>Error al cargar los productos</option>`;

    })

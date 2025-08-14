const sistema = new Sistema();

ocultarTodo();
mostrar("login");

function ocultar(pId){
  document.querySelector("#" + pId).style.display = "none";
}

function mostrar(pId){
  document.querySelector("#" + pId).style.display = "block";
}


function ocultarTodo(){
  document.querySelectorAll("section").forEach((section) => {
    section.style.display = "none";
  });
}


function logEnter(event){
  if (event.key === "Enter"){
    btnLogin();
  }
}

document.querySelector("#txtIngresar").addEventListener("keydown", logEnter);
document.querySelector("#txtContraIngresar").addEventListener("keydown", logEnter);


/*IR A REGISTRARSE*/

document.querySelector("#btnRegistrarLogin").addEventListener("click", irARegistro);

function irARegistro(){
  ocultarTodo();
  mostrar("registroClienteId");
}

/* REGISTRAR CLIENTE */

let clienteLogueado = null;
let paseadorLogueado = null;

document.querySelector("#btnRegistroCliente2").addEventListener("click", registroCliente);

function registroCliente() {
  document.querySelector("#ulErroresRegistroCliente").innerHTML = "";
  let nombre = document.querySelector("#txtNombreRegistroCliente").value;
  let contrasenia = document.querySelector("#pswdRegistroCliente").value;
  let nombrePerro = document.querySelector("#txtNombrePerro").value;
  let tamanioPerro = document.querySelector("#slcTamañoPerro").value;

  let clienteExistente = sistema.yaExisteCliente(nombre);
  let contraseniaConNumero = sistema.contraseniaNumero(contrasenia);
  let contraseniaMinus = sistema.noHayMinus(contrasenia);
  let contraseniaMayus = sistema.noHayMayus(contrasenia);
  let longitudContra = sistema.longitudContrasenia(contrasenia);
  let respuesta= "";


  if(nombre === ""){
    respuesta +=
      "<li> Debe ingresar un nombre </li>";

  } else if (clienteExistente) {
    respuesta +=
      "<li> El nombre ya esta ingresado </li>";

  } else if(contrasenia === ""){
    respuesta +=
      "<li> Debe ingresar una contraseña. </li>";
  } else if (!contraseniaConNumero || longitudContra || contraseniaMinus || contraseniaMayus ) {
    respuesta +=
      "<li> La contraseña debe tener:<br> - Al menos un número <br> - Más de 5 caracteres, <br>- Al menos una mayúscula y una minúscula </li>";
  
  } else if(nombrePerro === ""){
    respuesta +=
      "<li> Debe ingresar el nombre de su perro </li>"

  } else if(tamanioPerro === ""){
    respuesta +=
      "<li> Debe ingresar el tamaño de su perro </li>"
      
  } else {

    sistema.registrarClientes(nombre, contrasenia, nombrePerro, tamanioPerro);

    respuesta = "<li>El usuario se regitró correctamente!</li>";
  } 

  document.querySelector("#ulErroresRegistroCliente").innerHTML += respuesta;
}

/* VOLVER AL LOGIN */

document.querySelector("#btnIngresarDesdeRegistro").addEventListener("click", volverAIngresar);

function volverAIngresar(){
    ocultarTodo();
  mostrar("login");
}

/* LOGIN */

document.querySelector("#btnLogin").addEventListener("click", btnLogin);

function btnLogin(){

let nombre = document.querySelector("#txtIngresar").value;
let contra = document.querySelector("#txtContraIngresar").value;
let mensajeDeError = "";


clienteLogueado = sistema.obtenerClienteLogin(nombre,contra);
paseadorLogueado = sistema.obtenerPaseadorLogin(nombre,contra);

    
    if (clienteLogueado) {

      actualizarSelect();

      ocultarTodo();
      mostrar("interfazCliente");

      document.querySelector("#pInfoContratacion").innerHTML= "";
      document.querySelector("#pNoHayContratacionPendiente").innerHTML = "";

      let contratacionAceptada = sistema.contratacionPorCliente(nombre, "aceptado");
      let contratacionRechazada = sistema.contratacionPorCliente(nombre, "rechazado");
      let contratacionPendiente = sistema.contratacionPorCliente(nombre, "pendiente");
      let estado="";
      listaPaseadoresEnCliente();

      
      if(contratacionAceptada !== null){
        estado = `Caracteristicas de la contratacion:
      ${contratacionAceptada.idContratacion}, ${contratacionAceptada.paseador.nombreUsuario}, ${contratacionAceptada.estadoContratacion}`
        
      } else if(contratacionRechazada !== null){
        estado =  `Caracteristicas de la contratacion:
      ${contratacionRechazada.idContratacion}, ${contratacionRechazada.paseador.nombreUsuario}, ${contratacionRechazada.estadoContratacion}`
      
      } else if(contratacionPendiente !== null){
        estado =  `Caracteristicas de la contratacion:
      ${contratacionPendiente.idContratacion}, ${contratacionPendiente.paseador.nombreUsuario}, ${contratacionPendiente.estadoContratacion}`;

      } else {
        estado = "No hay contratación pendiente."
      }
      
      document.querySelector("#pNoHayContratacionPendiente").innerHTML = estado;

    } else if (paseadorLogueado){

      ocultarTodo() 
      mostrar("interfazPaseador")

      mostrarContratacionesPendientes(paseadorLogueado.nombreUsuario);
      mostrarContratacionesAceptadas(paseadorLogueado.nombreUsuario);

      document.querySelector("#pPaseadorConsulta").innerHTML= "";

      listaPaseadores();
      
    } else if(nombre === ""){

      mensajeDeError ="Debe ingresar un nombre de usuario.";

    } else if (contra === ""){
      mensajeDeError ="Debe ingresar una contraseña.";

    } else {
    mensajeDeError ="El usuario o contraseña son incorrectos.";
    }

  document.querySelector("#pLogin").innerHTML = mensajeDeError;

}



/* INTERFAZ CLIENTE CONTRATACION*/

document.querySelector("#btnContratar").addEventListener("click", contratarPasedor);

function contratarPasedor(){ 
  
  let paseadorElegido = document.querySelector("#slcPaseadoresDisponibles").value;  
  let paseadorContratado = sistema.obtenerPaseador(paseadorElegido);
  let hayContratacionAceptada = sistema.contratacionPorCliente(clienteLogueado.nombreUsuario, "aceptado");
  let hayContratacionPendiente = sistema.contratacionPorCliente(clienteLogueado.nombreUsuario, "pendiente");

  document.querySelector("#pNoHayContratacionPendiente").innerHTML = "";

  let respuesta = "";
  
  if (hayContratacionPendiente !== null){
    respuesta = "Ya tienes una contratacion pendiente, debes esperar o cancelar la misma";

    /* validacion para realizar una contratacion */
  } else if(hayContratacionAceptada !== null){
    respuesta = "Ya tienes una contratacion aceptada, no puedes realizar una nueva contratación.";
    
  } else {
    let datosContratacion = sistema.newContratacion(clienteLogueado,paseadorContratado);
    
    respuesta = `Se ha realizado la contratación.
    <br><br>
    Caracteristicas de la contratacion:
    ${datosContratacion.idContratacion}, ${datosContratacion.paseador.nombreUsuario}, ${datosContratacion.estadoContratacion}`;
    
  }

    document.querySelector("#pInfoContratacion").innerHTML = respuesta;

}

  function actualizarSelect(){

    let select = document.querySelector("#slcPaseadoresDisponibles");
    let options = "";

    for(let i = 0; i < sistema.paseadores.length; i++){
    let paseadorActual = sistema.paseadores[i];

      if (sistema.cuposQueOcupa(clienteLogueado.tamanioPerro) <= paseadorActual.cuposDisponibles){
        options += `<option> ${paseadorActual.nombreUsuario}</option>`;
      }
    }
    select.innerHTML= options;
  }


/* CANCELAR CONTRATACION */
document.querySelector("#btnCancelarContratacion").addEventListener("click", cancelarContratacion);



  function cancelarContratacion(){

    let contratacionPendiente = sistema.contratacionPorCliente(clienteLogueado.nombreUsuario,"pendiente");
    let aceptada = sistema.contratacionPorCliente(clienteLogueado.nombreUsuario,"aceptado");

    let respuesta= "";

    if(aceptada !== null){
      respuesta = "No se puede cancelar la contratación ya que la misma ya esta aceptada."
    
    } else if(contratacionPendiente === null){
      respuesta = "No existe ninguna contratacion pendiente!"
  
    } else {
      sistema.cancelarContratacion(clienteLogueado.nombreUsuario);
      respuesta = "Tu contratacion ha sido cancelada."
      
    }

    document.querySelector("#pNoHayContratacionPendiente").innerHTML = respuesta;
    document.querySelector("#pInfoContratacion").innerHTML = "";
  }




/* CERRAR SESION */

document.querySelector("#btnCerrarSesionP").addEventListener("click", cerrarSesion);
document.querySelector("#btnCerrarSesionC").addEventListener("click", cerrarSesion)


function cerrarSesion(){

  ocultarTodo();
  mostrar("login")

  clienteLogueado = null;
  paseadorLogueado = null;
}

/* INTERFAZ PASEADOR */

function mostrarContratacionesPendientes(usuarioPaseador){
  let contratacionesP = sistema.contratacionPorPaseador(usuarioPaseador, "pendiente");


  let contratacionesPendientes = "";

  if(contratacionesP.length === 0){
    document.querySelector("#tablaPendiente").style.display = "table";

      contratacionesPendientes +=   `
        <tr>
            <td colspan="4">
              No hay contrataciones pendientes
            </td>
          </tr>`;
        
    
    } else {

    document.querySelector("#tablaPendiente").style.display = "table";

      for(let c of contratacionesP){

        contratacionesPendientes +=         `
        <tr>
            <td>${c.idContratacion}</td>
            <td>${c.cliente.nombreUsuario}</td>
            <td>${c.cliente.nombrePerro}, ${c.cliente.tamanioPerro}</td>
            <td>
              <button class="btnProcesar" data-id="${c.cliente.nombreUsuario}">Procesar</button>
            </td>
          </tr>`;
        }
      }
  

    document.querySelector("#reservasPendientes").innerHTML = contratacionesPendientes;
    bindearBotonProcesar();
}

function mostrarContratacionesAceptadas(usuarioPaseador){
  let contratacionesA = sistema.contratacionPorPaseador(usuarioPaseador, "aceptado");

  document.querySelector("#noHayPerrosAsignados").innerHTML = "";
  let contratacionesAceptadas = "";
  let aceptadas = 0;

  for(let c of contratacionesA){
    if(c.estadoContratacion === "aceptado"){
    contratacionesAceptadas +=         
    `<tr>
      <td>${c.idContratacion}</td>
      <td>${c.cliente.nombreUsuario}</td>
      <td>${c.cliente.nombrePerro}, ${c.cliente.tamanioPerro}</td>
      <td>${c.estadoContratacion}</td>
    </tr>`

    aceptadas++;
    }
  }

  if (aceptadas === 0){
      document.querySelector("#tablaAceptado").style.display = "none";

      document.querySelector("#noHayPerrosAsignados").innerHTML += "No hay perros asignados actualmente."

  } else {
    document.querySelector("#reservasAceptadas").innerHTML = contratacionesAceptadas;
    document.querySelector("#tablaAceptado").style.display = "table";
  }
}



function bindearBotonProcesar(){

  let botones = document.querySelectorAll(".btnProcesar");

  for(let i = 0; i < botones.length;i++){
  let boton = botones[i];

  boton.addEventListener("click", procesar);
  }
} 

function procesar(){
      this.disabled = true

  let nombreParaContratacion = this.getAttribute("data-id"); // Nos da un nombre, no el id.
  let conseguirUsuarioCliente = sistema.obtenerCliente(nombreParaContratacion);
  let contratacionesParaPaseador = sistema.contratacionPorPaseador(paseadorLogueado.nombreUsuario, "aceptado");
  let perrosIncompatibles = false;
  let tamanioPerro = 0;
  let respuesta = "";

    if(conseguirUsuarioCliente.tamanioPerro === "grande"){

      for(let i=0; i < contratacionesParaPaseador.length; i++){
    
        if(contratacionesParaPaseador[i].cliente.tamanioPerro === "chico"){
          perrosIncompatibles=true;
          break;
        }
      }
    }

    if (conseguirUsuarioCliente.tamanioPerro === "chico"){
      for(let i=0; i < contratacionesParaPaseador.length; i++){
    
        if(contratacionesParaPaseador[i].cliente.tamanioPerro === "grande"){
          perrosIncompatibles=true;
          break;
        }
      }
    }
    switch(conseguirUsuarioCliente.tamanioPerro){
      case "grande": tamanioPerro=4;
      break;
      case "mediano": tamanioPerro=2;
      break;
      case "chico": tamanioPerro=1;
      break;
    }


    if (perrosIncompatibles === true || paseadorLogueado.cuposDisponibles < tamanioPerro){
      if(perrosIncompatibles === true){
        respuesta = "La contratación ha sido rechazada porque no pueden haber perros grandes y chicos juntos.";
      } else if(paseadorLogueado.cuposDisponibles < tamanioPerro){
        respuesta = "La contratación ha sido rechazada por falta de cupos";
      }
      sistema.cambiarEstadoContratacion(conseguirUsuarioCliente, "rechazado");
    
    } else {
      sistema.cambiarEstadoContratacion(conseguirUsuarioCliente, "aceptado");

      paseadorLogueado.cuposDisponibles = paseadorLogueado.cuposDisponibles - tamanioPerro;
      
      
      respuesta = "La contratación ha sido aceptada";

    }
    
    document.querySelector("#pPaseadorConsulta").innerHTML= respuesta;

    listaPaseadores();
    mostrarContratacionesPendientes(paseadorLogueado.nombreUsuario);
    mostrarContratacionesAceptadas(paseadorLogueado.nombreUsuario);

}


function listaPaseadores(){

    let ulPerrosAsignados = document.querySelector("#ulPerrosAsignados");
    ulPerrosAsignados.innerHTML = "";
      
    let contratacionesAceptadas= sistema.contratacionPorPaseador(paseadorLogueado.nombreUsuario,"aceptado");
      for(let c of contratacionesAceptadas){
        ulPerrosAsignados.innerHTML+= `<li>${c.cliente.nombrePerro}: ${c.cliente.tamanioPerro} </li> `;
      }
        let porcentajeCupos = 100 - (paseadorLogueado.cuposDisponibles * 100) / paseadorLogueado.cuposTotales;
        ulPerrosAsignados.innerHTML+= `<li>Cupos totales: ${paseadorLogueado.cuposTotales} </li>
        <li>Cupos disponibles: ${paseadorLogueado.cuposDisponibles} </li>
        <li>Porcentaje de ocupación: ${porcentajeCupos}% </li>`
}

function listaPaseadoresEnCliente(){

  let respuesta = `Cantidad de perros por paseador: <br><br>`
  let paseadores = sistema.paseadores;
  

  for(let p of paseadores){
    let contratacionesAceptadas = sistema.contratacionPorPaseador(p.nombreUsuario, "aceptado");

    respuesta += `<li> ${p.nombreCompleto} : ${contratacionesAceptadas.length} </li>`
  }

  document.querySelector("#ulPaseadoresDisponiles").innerHTML= respuesta;
}
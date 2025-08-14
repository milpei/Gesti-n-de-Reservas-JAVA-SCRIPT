
class Sistema {
  constructor() {
    this.clientes = [
      new Cliente("ricardo", "Ricardo1234", "roco", "grande"), 
      new Cliente("ignacio", "Ignacio1234", "peluche", "chico"),
      new Cliente("agustin", "Agustin1234", "bruno", "mediano"),
      new Cliente("bruno", "Bruno1234", "tj", "grande"),
      new Cliente("florencia", "Florencia1234", "titi", "chico"),
      new Cliente("martina", "Martina1234", "manuela", "mediano"),
      new Cliente("camila", "Camila1234", "lola", "chico"),
      new Cliente("lucas", "Lucas1234", "bobby", "grande"),
      new Cliente("valentina", "Valentina1234", "kira", "mediano"),
      new Cliente("diego", "Diego1234", "max", "chico"),
      new Cliente("javier", "Javier1234", "duque", "mediano"),
      new Cliente("sofia", "Sofia1234", "luna", "grande"),
      new Cliente("marcos", "Marcos1234", "toby", "chico"),
      new Cliente("emilia", "Emilia1234", "milo", "mediano"),
      new Cliente("fernando", "Fernando1234", "rocky", "grande"),
      new Cliente("julieta", "Julieta1234", "nala", "chico"),
      new Cliente("tomas", "Tomas1234", "odin", "mediano"),
      new Cliente("antonella", "Antonella1234", "bella", "grande"),
      new Cliente("mateo", "Mateo1234", "simba", "chico"),
      new Cliente("victoria", "Victoria1234", "daisy", "mediano")
    ];
    this.paseadores = [
      new Paseador("pepe argento", "pepe", "Pepe1234", 10, 6), 
      new Paseador("juan rama", "juan", "Juan1234", 8, 5),
      new Paseador("facu navaja", "facu", "Facu1234", 12, 11),
      new Paseador("sofia arjona", "sofi", "Sofi1234", 10, 10),
      new Paseador("mica cocoa", "mica", "Mica1234", 7, 5)
    ];
    this.contrataciones = [
        new Contratacion(this.clientes[0], this.paseadores[0], "aceptado"),    
        new Contratacion(this.clientes[1], this.paseadores[2], "aceptado"),    
        new Contratacion(this.clientes[4], this.paseadores[1], "aceptado"),   
        new Contratacion(this.clientes[7], this.paseadores[2], "rechazado"),   
        new Contratacion(this.clientes[15], this.paseadores[3], "pendiente"),  
        new Contratacion(this.clientes[3], this.paseadores[3], "pendiente"),   
        new Contratacion(this.clientes[11], this.paseadores[3], "cancelado"),  
        new Contratacion(this.clientes[9], this.paseadores[4], "cancelado"),   
        new Contratacion(this.clientes[5], this.paseadores[1], "aceptado"),   
        new Contratacion(this.clientes[8], this.paseadores[4], "aceptado")    
    ];
  }


  registrarClientes(nombre, contrasenia, nombrePerro, tamanioPerro) {
    this.clientes.push(new Cliente(nombre, contrasenia, nombrePerro, tamanioPerro));
  }

  yaExisteCliente(nombre) {
    let nombreMinu = nombre.toLowerCase();
    let existe = false;
    
    for (let i = 0; i < this.clientes.length; i++) {
      if (this.clientes[i].nombreUsuario.toLowerCase() === nombreMinu) {
        existe = true;
      }
    }
    return existe;
  }
  
  contraseniaNumero(contrasenia) {
    let numero = false;
    for (let e = 0; e < contrasenia.length; e++) {

      //Comprobar si la contraseña tiene un numero
      
      if (contrasenia.charCodeAt(e) >= 48 && contrasenia.charCodeAt(e) <= 57) {
        numero = true;
      }
    }
    return numero;
  }


  longitudContrasenia(contrasenia) {
    let cumple = false; 
    if (contrasenia.length < 5) {
      cumple = true;
    }
    return cumple;
  }
  
  noHayMinus(contrasenia) {
    let noHay = false;
    let minus = 0;

    for(let i=0; i<contrasenia.length; i++){
      if(contrasenia.charCodeAt(i) >= 97 && contrasenia.charCodeAt(i) <= 122){ 
        minus ++;
      }
    }
    if (minus === 0){
      noHay = true;
    }
    return noHay;

  }
  
  noHayMayus(contrasenia) {
    let noHay = false;
    let mayus = 0;

    for(let i=0; i<contrasenia.length; i++){
      if(contrasenia.charCodeAt(i) >= 65 && contrasenia.charCodeAt(i) <= 90){ 
        mayus ++;
      }
    }
        if (mayus === 0){
      noHay = true;
    }
    return noHay;

  }
  
  /* LOGIN */

  obtenerClienteLogin(pUsuarioCliente, pContraseniaCliente){
    let objCliente = null;
    
    for(let i = 0; i < this.clientes.length; i++){
      let clienteActual = this.clientes[i];
      
      if(pUsuarioCliente.toLowerCase() === clienteActual.nombreUsuario.toLowerCase() && pContraseniaCliente === clienteActual.contraseniaCliente){
        objCliente = clienteActual;
      }
    }
    
    return objCliente
  }

  obtenerCliente(pUsuarioCliente){
    let objCliente = null;
    
    for(let i = 0; i < this.clientes.length; i++){
      let clienteActual = this.clientes[i];
      
      if(pUsuarioCliente === clienteActual.nombreUsuario){
        objCliente = clienteActual;
      }
    }
    return objCliente;
  }

  obtenerPaseadorLogin(pUsuarioPaseador, pContraPaseador){
    let objPaseador =null;

    for(let i=0; i< this.paseadores.length;i++){
      let paseadorActual= this.paseadores[i];
      
      if(pUsuarioPaseador.toLowerCase() === paseadorActual.nombreUsuario.toLowerCase() && pContraPaseador === paseadorActual.contraseniaPaseador){

      objPaseador= paseadorActual;        
      }
    } 
    return objPaseador;
  }


  obtenerPaseador(pNombrePaseador){
    let objPaseador = null;
    
    for(let i = 0; i < this.paseadores.length; i++){
      let paseadorActual = this.paseadores[i];
      
      if(pNombrePaseador.toLowerCase() === paseadorActual.nombreUsuario.toLowerCase()){

        objPaseador = paseadorActual;
      }
    }
    
    return objPaseador;
  }

  
  newContratacion(cliente,paseador){
    
        let nuevaContratacion = new Contratacion(cliente, paseador,"pendiente");
        this.contrataciones.push(nuevaContratacion);

        return nuevaContratacion;
  }


  cancelarContratacion(nombreUsuario){
      let seCancelo = false;

    for(let i = 0; i < this.contrataciones.length; i++){
      let actual = this.contrataciones[i]

      if(actual.cliente.nombreUsuario === nombreUsuario && actual.estadoContratacion === "pendiente"){
          actual.cancelar();
          seCancelo= true;
      }
    }
    return seCancelo;
  }


  contratacionPorPaseador(nombrePaseador, filtro){

    let contratacionPorPaseador=[];
    for(let i=0; i < this.contrataciones.length; i++){
      let c = this.contrataciones[i];
      if(c.estadoContratacion === filtro && nombrePaseador === c.paseador.nombreUsuario){
        contratacionPorPaseador.push(c);
    } 
  }
      return contratacionPorPaseador;
}

  contratacionPorCliente(nombreCliente, filtro){

    let contratacionPorCliente = null;

    for(let i=0; i < this.contrataciones.length; i++){
      let c = this.contrataciones[i];

      if(c.estadoContratacion === filtro && nombreCliente === c.cliente.nombreUsuario){
        contratacionPorCliente = c;
    } 
  }
      return contratacionPorCliente;
}

  cambiarEstadoContratacion(clienteUser,nuevoEstado){

    for(let i=0; i < this.contrataciones.length; i++){
      if(this.contrataciones[i].cliente === clienteUser && this.contrataciones[i].estadoContratacion === "pendiente"){
        this.contrataciones[i].estadoContratacion = nuevoEstado;

      }
    }
  } 

  


  /* ACTUALIZAR SELECT */


    cuposQueOcupa(tamanio){
    let ocupa = 0;

      if (tamanio === "grande") {
        ocupa += 4;
      } else if (tamanio === "mediano") {
        ocupa += 2;
      } else if (tamanio === "chico") {
        ocupa += 1;
      }
      return ocupa;
  }


}


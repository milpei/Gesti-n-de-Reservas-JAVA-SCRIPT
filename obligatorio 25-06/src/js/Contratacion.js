let idContrataciones = 0;

class Contratacion{
    constructor(_cliente,_paseador,_estadoContratacion){
        this.cliente = _cliente;
        this.paseador = _paseador;
        this.estadoContratacion = _estadoContratacion;
        this.idContratacion = ++idContrataciones;
    }

    aceptar(){
        this.estadoContratacion = "aceptado";
    }

    rechazar(){
        this.estadoContratacion = "rechazado";
    }

    cancelar(){
        this.estadoContratacion = "cancelado";
    }

}
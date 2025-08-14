let idPaseador = 0;
class Paseador {
    constructor(_nombreCompleto,_nombreUsuario, _contraseniaPaseador, _cuposTotales, _cuposDisponibles ) {

        this.nombreCompleto = _nombreCompleto;
        this.nombreUsuario = _nombreUsuario;
        this.contraseniaPaseador = _contraseniaPaseador;
        this.cuposTotales = _cuposTotales;
        this.cuposDisponibles =_cuposDisponibles;
        this.idPaseador = ++idPaseador;
    }
}

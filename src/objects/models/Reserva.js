export class Reserva {
  constructor(id, clienteId, pacoteId, valorPago) {
    this.id = id;
    this.clienteId = clienteId;
    this.pacoteId = pacoteId;
    this.valorPago = parseFloat(valorPago);
    this.dataReserva = new Date().toISOString();
  }
}

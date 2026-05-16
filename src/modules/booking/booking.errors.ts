export class BookingError extends Error {
  constructor(public code: string, message: string) {
    super(message);
    this.name = "BookingError";
  }
}

export class BlockNotAvailableError extends BookingError {
  constructor() {
    super("BLOCK_NOT_AVAILABLE", "El bloque seleccionado no está disponible para esta fecha.");
  }
}

export class InvalidDateError extends BookingError {
  constructor() {
    super("INVALID_DATE", "La fecha seleccionada no es válida. Debe ser una fecha futura.");
  }
}

export class BookingNotFoundError extends BookingError {
  constructor() {
    super("BOOKING_NOT_FOUND", "La reserva solicitada no fue encontrada.");
  }
}

export class DateBlockedError extends BookingError {
  constructor() {
    super("DATE_BLOCKED", "La fecha seleccionada está bloqueada.");
  }
}

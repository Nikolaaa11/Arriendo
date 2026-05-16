export const BLOCK_TYPES = {
  AM: { label: "Mañana", startTime: "08:00", endTime: "14:00" },
  PM: { label: "Tarde", startTime: "14:00", endTime: "20:00" },
  FULL: { label: "Día Completo", startTime: "08:00", endTime: "20:00" },
} as const;

export const BOOKING_STATUS_LABELS = {
  PENDING: "Pendiente",
  CONFIRMED: "Confirmada",
  CANCELLED: "Cancelada",
  COMPLETED: "Completada",
  NO_SHOW: "No asistió",
} as const;

export const PAYMENT_STATUS_LABELS = {
  PENDING: "Pendiente",
  PAID: "Pagado",
  PARTIAL: "Parcial",
  REFUNDED: "Reembolsado",
  WAIVED: "Exento",
} as const;

export const DAYS_OF_WEEK = [
  "Domingo", "Lunes", "Martes", "Miércoles",
  "Jueves", "Viernes", "Sábado",
] as const;

export const WHATSAPP_NUMBER = "+56963037492";
export const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER.replace("+", "")}`;

export const MAX_BOOKINGS_PER_DAY = 2; // AM + PM
export const CANCELLATION_HOURS_LIMIT = 24;

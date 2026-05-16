import { z } from "zod";

export const createBookingSchema = z.object({
  date: z.coerce.date().refine((d) => d > new Date(), "La fecha debe ser futura"),
  blockId: z.string().min(1, "Bloque requerido"),
  officeId: z.string().min(1, "Oficina requerida"),
  notes: z.string().max(500).optional(),
});

export const cancelBookingSchema = z.object({
  reason: z.string().min(1, "Motivo requerido").max(500),
});

export const bookingFiltersSchema = z.object({
  status: z.enum(["PENDING", "CONFIRMED", "CANCELLED", "COMPLETED", "NO_SHOW"]).optional(),
  dateFrom: z.coerce.date().optional(),
  dateTo: z.coerce.date().optional(),
  page: z.coerce.number().int().positive().default(1),
  pageSize: z.coerce.number().int().positive().max(100).default(20),
});

export type CreateBookingSchema = z.infer<typeof createBookingSchema>;
export type CancelBookingSchema = z.infer<typeof cancelBookingSchema>;

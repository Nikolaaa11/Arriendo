import type { BookingStatus, PaymentStatus } from "@prisma/client";

export interface CreateBookingInput {
  date: Date;
  blockId: string;
  officeId: string;
  userId: string;
  notes?: string;
}

export interface BookingFilters {
  status?: BookingStatus;
  dateFrom?: Date;
  dateTo?: Date;
  page?: number;
  pageSize?: number;
}

export interface BookingWithRelations {
  id: string;
  code: string;
  date: Date;
  status: BookingStatus;
  totalPrice: number | null;
  paymentStatus: PaymentStatus;
  user: { id: string; name: string; email: string; phone: string | null };
  block: { id: string; type: string; label: string; startTime: string; endTime: string };
  office: { id: string; name: string; address: string };
}

import type { Booking } from "@prisma/client";
import type { CreateBookingInput, BookingFilters, BookingWithRelations } from "./booking.types";
import type { PaginatedResult } from "@/types";

export interface IBookingRepository {
  create(input: CreateBookingInput & { code: string; totalPrice: number }): Promise<Booking>;
  findById(id: string): Promise<BookingWithRelations | null>;
  findByCode(code: string): Promise<BookingWithRelations | null>;
  findByUser(userId: string, filters: BookingFilters): Promise<PaginatedResult<BookingWithRelations>>;
  findByDateRange(officeId: string, from: Date, to: Date): Promise<Booking[]>;
  existsForDateAndBlock(officeId: string, blockId: string, date: Date): Promise<boolean>;
  updateStatus(id: string, status: string, data?: Record<string, unknown>): Promise<Booking>;
}

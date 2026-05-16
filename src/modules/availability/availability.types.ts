import type { BlockType } from "@prisma/client";

export interface DayAvailability {
  date: string; // ISO date
  blocks: BlockAvailability[];
  isBlocked: boolean;
  blockReason?: string;
}

export interface BlockAvailability {
  blockId: string;
  type: BlockType;
  label: string;
  startTime: string;
  endTime: string;
  isAvailable: boolean;
  price: number;
}

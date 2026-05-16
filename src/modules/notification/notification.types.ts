export interface NotificationPayload {
  to: string;
  subject: string;
  template: "booking-pending" | "booking-confirmed" | "booking-cancelled" | "booking-reminder" | "payment-received";
  data: Record<string, unknown>;
}

export interface IEmailAdapter {
  send(payload: NotificationPayload): Promise<{ success: boolean; messageId?: string }>;
}

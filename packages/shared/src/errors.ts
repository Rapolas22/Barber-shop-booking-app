export const API_ERROR_CODES = [
  "VALIDATION_ERROR",
  "UNAUTHENTICATED",
  "FORBIDDEN",
  "NOT_FOUND",
  "SLOT_TAKEN",
  "SLOT_UNAVAILABLE",
  "OUTSIDE_BOOKING_WINDOW",
  "CANCEL_TOO_LATE",
  "BOOKING_LIMIT_REACHED",
  "HAS_FUTURE_BOOKINGS",
  "BOOKINGS_IN_RANGE",
  "INTERNAL_ERROR",
] as const;

export type ApiErrorCode = (typeof API_ERROR_CODES)[number];

export type ApiError = {
  error: {
    code: ApiErrorCode;
    message: string;
  };
};

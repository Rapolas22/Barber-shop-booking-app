import type { ApiErrorCode } from "@barber/shared";

export class AppError extends Error {
  public status: number;
  public code: ApiErrorCode;
  constructor(status: number, code: ApiErrorCode, message: string) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

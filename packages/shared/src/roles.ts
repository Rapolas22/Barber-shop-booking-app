export const ROLES = ["customer", "barber"] as const;
export type Role = (typeof ROLES)[number];

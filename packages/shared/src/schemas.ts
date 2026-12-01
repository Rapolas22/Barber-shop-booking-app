import { z } from "zod";

const MINUTES_IN_DAY = 24 * 60;

export const serviceInputSchema = z.object({
  name: z.string().trim().min(1).max(60),
  durationMin: z.int().min(5).max(240),
  priceCents: z.int().min(0),
});
export type ServiceInput = z.infer<typeof serviceInputSchema>;

export const createBookingSchema = z.object({
  barberId: z.string().min(1),
  serviceId: z.string().min(1),
  startAt: z.iso.datetime(),
});
export type CreateBookingInput = z.infer<typeof createBookingSchema>;

export const rescheduleSchema = z.object({
  startAt: z.iso.datetime(),
});
export type RescheduleInput = z.infer<typeof rescheduleSchema>;

export const availabilityQuerySchema = z.object({
  barberId: z.string().min(1),
  serviceId: z.string().min(1),
  date: z.iso.date(), // "YYYY-MM-DD" in the shop's time zone
});
export type AvailabilityQuery = z.infer<typeof availabilityQuerySchema>;

const workingHoursEntrySchema = z
  .object({
    weekday: z.int().min(0).max(6), // 0 = Sunday, like JS getDay()
    startMinute: z.int().min(0).max(MINUTES_IN_DAY),
    endMinute: z.int().min(0).max(MINUTES_IN_DAY),
  })
  .refine((h) => h.startMinute < h.endMinute, {
    message: "startMinute must be before endMinute",
    path: ["endMinute"],
  });

export const workingHoursSchema = z.array(workingHoursEntrySchema).superRefine((hours, ctx) => {
  const sorted = [...hours].sort((a, b) => a.weekday - b.weekday || a.startMinute - b.startMinute);
  for (let i = 1; i < sorted.length; i++) {
    const prev = sorted[i - 1]!;
    const curr = sorted[i]!;
    if (prev.weekday === curr.weekday && curr.startMinute < prev.endMinute) {
      ctx.addIssue({
        code: "custom",
        message: `Overlapping working hours on weekday ${curr.weekday}`,
      });
    }
  }
});
export type WorkingHoursInput = z.infer<typeof workingHoursSchema>;

export const timeOffSchema = z
  .object({
    startAt: z.iso.datetime(),
    endAt: z.iso.datetime(),
    reason: z.string().trim().max(200).optional(),
  })
  .refine((t) => new Date(t.startAt) < new Date(t.endAt), {
    message: "startAt must be before endAt",
    path: ["endAt"],
  });
export type TimeOffInput = z.infer<typeof timeOffSchema>;

export const createBarberSchema = z.object({
  name: z.string().trim().min(1).max(80),
  email: z.email(),
});
export type CreateBarberInput = z.infer<typeof createBarberSchema>;

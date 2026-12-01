import { describe, expect, it } from "vitest";
import {
  availabilityQuerySchema,
  serviceInputSchema,
  timeOffSchema,
  workingHoursSchema,
} from "./index";

describe("serviceInputSchema", () => {
  it("accepts a valid service", () => {
    const result = serviceInputSchema.safeParse({
      name: "Fade",
      durationMin: 30,
      priceCents: 1500,
    });
    expect(result.success).toBe(true);
  });

  it("rejects durationMin 0", () => {
    const result = serviceInputSchema.safeParse({ name: "Fade", durationMin: 0, priceCents: 1500 });
    expect(result.success).toBe(false);
  });

  it("rejects durationMin 241", () => {
    const result = serviceInputSchema.safeParse({
      name: "Fade",
      durationMin: 241,
      priceCents: 1500,
    });
    expect(result.success).toBe(false);
  });
});

describe("availabilityQuerySchema", () => {
  const base = { barberId: "b1", serviceId: "s1" };

  it("accepts YYYY-MM-DD", () => {
    expect(availabilityQuerySchema.safeParse({ ...base, date: "2026-12-01" }).success).toBe(true);
  });

  it("rejects month 13", () => {
    expect(availabilityQuerySchema.safeParse({ ...base, date: "2026-13-01" }).success).toBe(false);
  });

  it("rejects d/m/yyyy format", () => {
    expect(availabilityQuerySchema.safeParse({ ...base, date: "1/12/2026" }).success).toBe(false);
  });
});

describe("workingHoursSchema", () => {
  it("rejects start equal to end", () => {
    const result = workingHoursSchema.safeParse([{ weekday: 1, startMinute: 600, endMinute: 600 }]);
    expect(result.success).toBe(false);
  });

  it("rejects overlapping ranges on the same weekday", () => {
    const result = workingHoursSchema.safeParse([
      { weekday: 1, startMinute: 600, endMinute: 780 },
      { weekday: 1, startMinute: 720, endMinute: 1080 },
    ]);
    expect(result.success).toBe(false);
  });

  it("accepts a split day with a lunch break", () => {
    const result = workingHoursSchema.safeParse([
      { weekday: 1, startMinute: 600, endMinute: 780 },
      { weekday: 1, startMinute: 840, endMinute: 1080 },
    ]);
    expect(result.success).toBe(true);
  });

  it("accepts a normal day", () => {
    const result = workingHoursSchema.safeParse([
      { weekday: 1, startMinute: 600, endMinute: 1080 },
    ]);
    expect(result.success).toBe(true);
  });
});

describe("timeOffSchema", () => {
  it("rejects endAt before startAt", () => {
    const result = timeOffSchema.safeParse({
      startAt: "2026-12-10T12:00:00Z",
      endAt: "2026-12-10T10:00:00Z",
    });
    expect(result.success).toBe(false);
  });

  it("accepts a valid range", () => {
    const result = timeOffSchema.safeParse({
      startAt: "2026-12-10T10:00:00Z",
      endAt: "2026-12-10T12:00:00Z",
    });
    expect(result.success).toBe(true);
  });
});

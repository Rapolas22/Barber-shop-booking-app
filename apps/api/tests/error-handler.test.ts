import { it, expect } from "vitest";
import express from "express";
import request from "supertest";
import { errorHandler } from "../src/middleware/error-handler";
import { AppError } from "../src/lib/app-error";

it("returns 500 with INTERNAL_ERROR when a route throws", async () => {
  const testApp = express();
  testApp.get("/boom", () => {
    throw new Error("secret database details");
  });
  testApp.use(errorHandler);

  const res = await request(testApp).get("/boom");

  expect(res.status).toBe(500);
  expect(res.body.error.code).toBe("INTERNAL_ERROR");
  expect(res.body.error.message).not.toContain("secret");
});

it("Returns 404 with NOT_FOUND AppError when a route throws", async () => {
  const testApp = express();
  testApp.get("/boom", () => {
    throw new AppError(404, "NOT_FOUND", "Something went wrong :(");
  });
  testApp.use(errorHandler);

  const res = await request(testApp).get("/boom");

  expect(res.status).toBe(404);
  expect(res.body.error.code).toBe("NOT_FOUND");
  expect(res.body.error.message).toBe("Something went wrong :(");
});

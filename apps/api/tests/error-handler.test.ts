import { it, expect } from "vitest";
import express from "express";
import request from "supertest";
import { errorHandler } from "../src/middleware/error-handler";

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

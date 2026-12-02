import type { ZodSchema } from "zod";
import type { Request, Response, NextFunction } from "express";

export const validateBody =
  (schema: ZodSchema) => (request: Request, response: Response, next: NextFunction) => {
    schema.parse(request.body);
    next();
  };

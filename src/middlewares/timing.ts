import { Request, Response, NextFunction } from "express";

export const timingMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const start = Date.now();

  res.on("finish", () => {
    const duration = Date.now() - start;
    console.log(`[TIMER] ${req.method} ${req.url} - ${duration}ms`);
  });

  next();
};

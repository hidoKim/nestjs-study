import { Request, Response, NextFunction } from "express";

export const loggerMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const now = new Date().toISOString();
  console.log(`[LOG] ${now} | Method: ${req.method} | URL: ${req.url}`);
  next(); // 다음 미들웨어로 넘겨줍니다.
};

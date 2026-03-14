import express, { Request, Response, NextFunction } from "express";

const app = express();
const port = 3000;

// 1. 로깅 미들웨어
app.use((req: Request, res: Response, next: NextFunction) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
  next();
});

app.get("/", (req: Request, res: Response) => {
  res.send("Hello World! NestJS 스터디 1주차입니다.");
});

app.listen(port, () => {
  console.log(`서버가 http://localhost:${port} 에서 실행 중입니다.`);
});

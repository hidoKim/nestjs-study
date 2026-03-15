import express from "express";
import "dotenv/config";
import { loggerMiddleware } from "./middlewares/logger";
import { timingMiddleware } from "./middlewares/timing";
import { errorHandler } from "./middlewares/error";

const app = express();
const PORT = process.env.PORT || 3000;

// 글로벌 미들웨어 등록 (순서대로 실행됨)
app.use(loggerMiddleware); // 1. 로그 찍고
app.use(timingMiddleware); // 2. 시간 측정 시작

app.get("/", (req, res) => {
  res.send("Hello World!");
});

// 에러 발생 테스트 라우트
app.get("/error-test", (req, res) => {
  throw new Error("미들웨어가 에러를 잘 잡는지 확인해보세요!");
});

// 에러 핸들러
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});

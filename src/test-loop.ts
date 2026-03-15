console.log("1. 시작");

// 비동기 작업 (이벤트 루프가 나중에 처리)
setTimeout(() => {
  console.log("2. 0초 뒤 실행 (비동기)");
}, 0);

// 동기 작업 (스레드를 점유하여 비동기 작업이 못 나오게 방해)
const start = Date.now();
while (Date.now() - start < 2000) {
  // 2초 동안 아무것도 안 하고 루프를 돌며 스레드를 꽉 잡고 있음
}
console.log("3. 2초간의 동기 작업 종료");

console.log("4. 끝");

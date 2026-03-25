export default {
  preset: "ts-jest",
  testEnvironment: "jsdom",
  transform: {
    "^.+\\.(ts|tsx)$": ["ts-jest", { tsconfig: "tsconfig.jest.json" }]
  },
  setupFilesAfterEnv: ["D:\\TEKI\\teko-fe-test\\setupTest.ts"]
};
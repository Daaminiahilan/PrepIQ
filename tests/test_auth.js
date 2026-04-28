import request from "supertest";
import app from "../server.js";

test("login route", async () => {
  const res = await request(app)
    .post("/api/auth/login")
    .send({ email: "test", password: "123" });

  expect(res.statusCode).toBe(200);
});
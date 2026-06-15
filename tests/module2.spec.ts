import { test, expect } from "@playwright/test";

const baseUrl = "https://restful-booker.herokuapp.com";

test("TC-06 | Pobierz token — poprawne dane", async ({ request }) => {
  const response = await request.post(`${baseUrl}/auth`, {
    data: {
      username: "admin",
      password: "password123",
    },
  });
  expect(response.status()).toBe(200);
  const tokenResponse = await response.json();
  expect(tokenResponse).toHaveProperty("token");
  expect(typeof tokenResponse.token).toBe("string");
  expect(tokenResponse.token.length).toBeGreaterThan(0);
});

test("TC-07 | Pobierz token — błędne hasło", async ({ request }) => {
  const response = await request.post(`${baseUrl}/auth`, {
    data: {
      username: "admin",
      password: "wrongpassword",
    },
  });
  expect(response.status()).toBe(200);
  expect(await response.json()).toHaveProperty("reason");
  expect((await response.json()).reason).toBe("Bad credentials");
});

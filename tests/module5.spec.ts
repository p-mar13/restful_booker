import { test, expect } from "@playwright/test";

const baseUrl = "https://restful-booker.herokuapp.com";

test("TC-15 | Usuń rezerwację", async ({ request }) => {
  const createRes = await request.post(`${baseUrl}/booking`, {
    data: {
      firstname: "John",
      lastname: "Doe",
      totalprice: 150,
      depositpaid: false,
      bookingdates: { checkin: "2025-05-01", checkout: "2025-05-02" },
      additionalneeds: "None",
    },
  });
  expect(createRes.ok()).toBeTruthy();
  const createBody = await createRes.json();
  const bookingId = createBody.bookingid;

  const authRes = await request.post(`${baseUrl}/auth`, {
    data: { username: "admin", password: "password123" },
  });
  expect(authRes.ok()).toBeTruthy();
  const { token } = await authRes.json();

  const deleteRes = await request.delete(`${baseUrl}/booking/${bookingId}`, {
    headers: { Cookie: `token=${token}` },
  });

  expect(deleteRes.status()).toBe(201);
});

test("TC-16 | Zweryfikuj usunięcie przez GET", async ({ request }) => {
  const createRes = await request.post(`${baseUrl}/booking`, {
    data: {
      firstname: "John",
      lastname: "Doe",
      totalprice: 150,
      depositpaid: false,
      bookingdates: { checkin: "2025-05-01", checkout: "2025-05-02" },
      additionalneeds: "None",
    },
  });
  expect(createRes.ok()).toBeTruthy();
  const createBody = await createRes.json();
  const bookingId = createBody.bookingid;

  const authRes = await request.post(`${baseUrl}/auth`, {
    data: { username: "admin", password: "password123" },
  });
  expect(authRes.ok()).toBeTruthy();
  const { token } = await authRes.json();

  const deleteRes = await request.delete(`${baseUrl}/booking/${bookingId}`, {
    headers: { Cookie: `token=${token}` },
  });

  expect(deleteRes.status()).toBe(201);
  const getRes = await request.get(`${baseUrl}/booking/${bookingId}`);
  expect(getRes.status()).toBe(404);
});

test("TC-17 | Usuń bez tokena", async ({ request }) => {
  const createRes = await request.post(`${baseUrl}/booking`, {
    data: {
      firstname: "John",
      lastname: "Doe",
      totalprice: 150,
      depositpaid: false,
      bookingdates: { checkin: "2025-05-01", checkout: "2025-05-02" },
      additionalneeds: "None",
    },
  });
  expect(createRes.ok()).toBeTruthy();
  const createBody = await createRes.json();
  const bookingId = createBody.bookingid;

  const deleteRes = await request.delete(`${baseUrl}/booking/${bookingId}`);

  expect(deleteRes.status()).toBe(403);
});

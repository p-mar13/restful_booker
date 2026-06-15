import { test, expect } from "@playwright/test";

const baseUrl = "https://restful-booker.herokuapp.com";

test("TC-11 | Pełna aktualizacja rezerwacji (PUT)", async ({ request }) => {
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

  const updateRes = await request.put(`${baseUrl}/booking/${bookingId}`, {
    headers: { Cookie: `token=${token}` },
    data: {
      firstname: "Joe",
      lastname: "Doe",
      totalprice: 100,
      depositpaid: true,
      bookingdates: { checkin: "2025-06-01", checkout: "2025-06-07" },
      additionalneeds: "Breakfast",
    },
  });

  expect(updateRes.status()).toBe(200);
  const body = await updateRes.json();
  expect(body).toHaveProperty("firstname");
  expect(body.firstname).toBe("Joe");
  expect(body).toHaveProperty("totalprice");
  expect(body.totalprice).toBe(100);
});

test("TC-12 | Częściowa aktualizacja rezerwacji (PATCH)", async ({
  request,
}) => {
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

  const updateRes = await request.patch(`${baseUrl}/booking/${bookingId}`, {
    headers: { Cookie: `token=${token}` },
    data: {
      firstname: "Joshua",
    },
  });

  expect(updateRes.status()).toBe(200);
  const body = await updateRes.json();
  expect(body).toHaveProperty("firstname");
  expect(body.firstname).toBe("Joshua");
  expect(body).toHaveProperty("totalprice");
  expect(body.totalprice).toBe(150);
  expect(body).toHaveProperty("bookingdates");
  expect(body.bookingdates).toHaveProperty("checkin");
  expect(body.bookingdates.checkin).toBe("2025-05-01");
  expect(body.bookingdates).toHaveProperty("checkout");
  expect(body.bookingdates.checkout).toBe("2025-05-02");
  expect(body).toHaveProperty("additionalneeds");
  expect(body.additionalneeds).toBe("None");
});

test("TC-13 | Aktualizacja bez tokena", async ({ request }) => {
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

  const updateRes = await request.put(`${baseUrl}/booking/${bookingId}`, {
    data: {
      firstname: "Joshua",
    },
  });

  expect(updateRes.status()).toBe(403);
});

test("TC-14 | Aktualizacja z Basic Auth zamiast tokena", async ({
  request,
}) => {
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

  const updateRes = await request.put(`${baseUrl}/booking/${bookingId}`, {
    headers: { Authorization: "Basic YWRtaW46cGFzc3dvcmQxMjM=" },
    data: {
      firstname: "Joshua",
      lastname: "Doe",
      totalprice: 100,
      depositpaid: false,
      bookingdates: { checkin: "2025-05-01", checkout: "2025-05-02" },
      additionalneeds: "None",
    },
  });

  expect(updateRes.status()).toBe(200);
  const body = await updateRes.json();
  expect(body).toHaveProperty("firstname");
  expect(body.firstname).toBe("Joshua");
  expect(body).toHaveProperty("totalprice");
  expect(body.totalprice).toBe(100);
});

import { test, expect } from "@playwright/test";

const baseUrl = "https://restful-booker.herokuapp.com";

test("TC-18 | Pełny cykl życia rezerwacji", async ({ request }) => {
  //Step 1: Pobierz token
  const authRes = await request.post(`${baseUrl}/auth`, {
    data: { username: "admin", password: "password123" },
  });
  expect(authRes.ok()).toBeTruthy();
  const { token } = await authRes.json();
  // Step 2: Utwórz rezerwację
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
  // Step 3: Zweryfikuj rezerwację przez GET
  const getRes = await request.get(`${baseUrl}/booking/${bookingId}`);
  expect(getRes.status()).toBe(200);
  // Step 4: Zaktualizuj rezerwację
  const updateRes = await request.patch(`${baseUrl}/booking/${bookingId}`, {
    headers: { Cookie: `token=${token}` },
    data: {
      additionalneeds: "Late checkout",
    },
  });
  expect(updateRes.status()).toBe(200);
  const updateBody = await updateRes.json();
  expect(updateBody).toHaveProperty("additionalneeds");
  expect(updateBody.additionalneeds).toBe("Late checkout");
  // Step 5: Zweryfikuj aktualizację przez GET
  const getRes2 = await request.get(`${baseUrl}/booking/${bookingId}`);
  expect(getRes2.status()).toBe(200);
  // Step 6: Usuń rezerwację
  const deleteRes = await request.delete(`${baseUrl}/booking/${bookingId}`, {
    headers: { Cookie: `token=${token}` },
  });
  expect(deleteRes.status()).toBe(201);
  expect(deleteRes.ok()).toBeTruthy();
  // Step 7: Zweryfikuj usunięcie przez GET
  const getRes3 = await request.get(`${baseUrl}/booking/${bookingId}`);
  expect(getRes3.status()).toBe(404);
});

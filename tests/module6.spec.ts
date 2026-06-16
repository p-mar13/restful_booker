import { test, expect } from "@playwright/test";

const baseUrl = "https://restful-booker.herokuapp.com";

test("TC-18 | Pełny cykl życia rezerwacji", async ({ request }) => {
  let token: string;
  let bookingId: number;

  await test.step("Pobierz token", async () => {
    const authRes = await request.post(`${baseUrl}/auth`, {
      data: { username: "admin", password: "password123" },
    });

    expect(authRes.ok()).toBeTruthy();
    const authBody = await authRes.json();
    token = authBody.token;
    expect(token).toBeTruthy();
  });

  await test.step("Utwórz rezerwację", async () => {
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
    bookingId = createBody.bookingid;
    expect(typeof bookingId).toBe("number");
  });

  await test.step("Zweryfikuj rezerwację przez GET", async () => {
    const getRes = await request.get(`${baseUrl}/booking/${bookingId}`);
    expect(getRes.status()).toBe(200);
  });

  await test.step("Zaktualizuj rezerwację", async () => {
    const updateRes = await request.put(`${baseUrl}/booking/${bookingId}`, {
      headers: { Cookie: `token=${token}` },
      data: {
        firstname: "John",
        lastname: "Doe",
        totalprice: 150,
        depositpaid: false,
        bookingdates: { checkin: "2025-05-01", checkout: "2025-05-02" },
        additionalneeds: "Late checkout",
      },
    });

    expect(updateRes.status()).toBe(200);
    const updateBody = await updateRes.json();
    expect(updateBody).toHaveProperty("additionalneeds");
    expect(updateBody.additionalneeds).toBe("Late checkout");
  });

  await test.step("Zweryfikuj aktualizację przez GET", async () => {
    const getRes2 = await request.get(`${baseUrl}/booking/${bookingId}`);
    expect(getRes2.status()).toBe(200);
    const bookingData = await getRes2.json();
    expect(bookingData.additionalneeds).toBe("Late checkout");
  });

  await test.step("Usuń rezerwację", async () => {
    const deleteRes = await request.delete(`${baseUrl}/booking/${bookingId}`, {
      headers: { Cookie: `token=${token}` },
    });

    expect(deleteRes.status()).toBe(201);
    expect(deleteRes.ok()).toBeTruthy();
  });

  await test.step("Zweryfikuj usunięcie przez GET", async () => {
    const getRes3 = await request.get(`${baseUrl}/booking/${bookingId}`);
    expect(getRes3.status()).toBe(404);
  });
});

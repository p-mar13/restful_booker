import { test, expect } from "@playwright/test";

const baseUrl = "https://restful-booker.herokuapp.com";

test("TC-08 | Utwórz nową rezerwację", async ({ request }) => {
  const response = await request.post(`${baseUrl}/booking`, {
    data: {
      firstname: "John",
      lastname: "Doe",
      totalprice: 150,
      depositpaid: true,
      bookingdates: {
        checkin: "2025-06-01",
        checkout: "2025-06-07",
      },
      additionalneeds: "Breakfast",
    },
  });
  expect(response.status()).toBe(200);
  expect(await response.json()).toHaveProperty("bookingid");
  expect(await response.json()).toHaveProperty("booking");
  const booking = (await response.json()).booking;

  expect(booking).toHaveProperty("firstname");
  expect(booking.firstname).toBe("John");
  expect(booking).toHaveProperty("lastname");
  expect(booking.lastname).toBe("Doe");
  expect(booking).toHaveProperty("totalprice");
  expect(booking.totalprice).toBe(150);
  expect(booking).toHaveProperty("depositpaid");
  expect(booking.depositpaid).toBe(true);
  expect(booking).toHaveProperty("bookingdates");
  expect(booking.bookingdates).toHaveProperty("checkin");
  expect(booking.bookingdates.checkin).toBe("2025-06-01");
  expect(booking.bookingdates).toHaveProperty("checkout");
  expect(booking.bookingdates.checkout).toBe("2025-06-07");
  expect(booking).toHaveProperty("additionalneeds");
  expect(booking.additionalneeds).toBe("Breakfast");
});

test("TC-09 | Utwórz rezerwację i zweryfikuj przez GET", async ({
  request,
}) => {
  const response = await request.post(`${baseUrl}/booking`, {
    data: {
      firstname: "John",
      lastname: "Doe",
      totalprice: 150,
      depositpaid: true,
      bookingdates: {
        checkin: "2025-06-01",
        checkout: "2025-06-07",
      },
      additionalneeds: "Breakfast",
    },
  });
  expect(response.status()).toBe(200);
  const bookingId = (await response.json()).bookingid;
  const getResponse = await request.get(`${baseUrl}/booking/${bookingId}`);
  expect(getResponse.status()).toBe(200);
  const booking = await getResponse.json();
  expect(booking).toHaveProperty("firstname");
  expect(booking.firstname).toBe("John");
  expect(booking).toHaveProperty("lastname");
  expect(booking.lastname).toBe("Doe");
});

test("TC-10 | Utwórz rezerwację bez wymaganego pola", async ({ request }) => {
  const response = await request.post(`${baseUrl}/booking`, {
    data: {
      firstname: "John",
      totalprice: 150,
      depositpaid: true,
      bookingdates: {
        checkin: "2025-06-01",
        checkout: "2025-06-07",
      },
      additionalneeds: "Breakfast",
    },
  });
  expect(response.status()).toBe(500);
});

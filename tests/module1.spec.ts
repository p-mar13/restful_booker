import { test, expect } from "@playwright/test";

const baseUrl = "https://restful-booker.herokuapp.com";

test("TC-01 | Health Check", async ({ request }) => {
  const response = await request.get(`${baseUrl}/ping`);
  expect(response.status()).toBe(201);
});

test("TC-02 | Pobierz listę rezerwacji", async ({ request }) => {
  const response = await request.get(`${baseUrl}/booking`);
  expect(response.status()).toBe(200);
  const bookings = await response.json();
  expect(bookings).toBeInstanceOf(Array);
  bookings.forEach((booking: any) => {
    expect(booking).toHaveProperty("bookingid");
  });
});

test("TC-03 | Pobierz szczegóły rezerwacji", async ({ request }) => {
  const response = await request.get(`${baseUrl}/booking/1`);
  expect(response.status()).toBe(200);
  const booking = await response.json();
  expect(booking).toBeInstanceOf(Object);

  expect(booking).toHaveProperty("firstname");
  expect(booking).toHaveProperty("lastname");
  expect(booking).toHaveProperty("totalprice");
  expect(booking).toHaveProperty("depositpaid");
  expect(booking).toHaveProperty("bookingdates");

  expect(booking.bookingdates).toHaveProperty("checkin");
  expect(booking.bookingdates).toHaveProperty("checkout");

  expect(typeof booking.totalprice).toBe("number");
  expect(typeof booking.depositpaid).toBe("boolean");
});

test("TC-04 | Filtrowanie rezerwacji po imieniu", async ({ request }) => {
  const response = await request.get(
    `${baseUrl}/booking?firstname=Susan&lastname=Jackson`,
  );
  expect(response.status()).toBe(200);
  const bookings = await response.json();
  expect(bookings).toBeInstanceOf(Array);
});

test("TC-05 | Rezerwacja o nieistniejącym ID", async ({ request }) => {
  const response = await request.get(`${baseUrl}/booking/9999999`);
  expect(response.status()).toBe(404);
});

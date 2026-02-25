export const testData = {
  searchQuery: "Hammer",
  productToCart: "Claw Hammer",
  expectedCartQuantity: "1",

  newUser: {
    firstName: "Jan",
    lastName: "Kowalski",
    dob: "1990-01-01",
    address: "Prosta 1",
    postcode: "00-001",
    city: "Warszawa",
    state: "Mazowieckie",
    country: "Poland",
    phone: "123456789",
    password: process.env.USER_PASSWORD,
  },
  loginEmail: process.env.USER_EMAIL,
  uniqueEmail: `jan.kowalski_${Date.now()}@example.com`,
};

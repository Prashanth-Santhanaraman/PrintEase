const hasValidContactDetails = (email, phone) =>
  typeof email === "string" &&
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) &&
  typeof phone === "string" &&
  /^\+?[0-9\s()-]{7,20}$/.test(phone.trim());

module.exports = { hasValidContactDetails };

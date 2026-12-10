// Clinic token rules. This file does not access the page or localStorage.
function createClinic({ limit = 20, tokens = [] } = {}) {
  let records = tokens.map(token => ({ ...token }));
  let nextToken = records.reduce((highest, item) => {
    return Number.isInteger(item.token) && item.token > highest ? item.token : highest;
  }, 0) + 1;

  function refused(error) {
    return { ok: false, error };
  }

  function book({ name, phone } = {}) {
    if (typeof name !== "string" || !name.trim()) {
      return refused("Enter a patient name.");
    }
    if (typeof phone !== "string" || !phone.trim()) {
      return refused("Enter a phone number.");
    }
    if (records.some(item => item.phone === phone && item.status === "waiting")) {
      return refused("This phone number already has a waiting token.");
    }
    const activeCount = records.filter(item => item.status !== "cancelled").length;
    if (activeCount >= limit) {
      return refused("The daily patient limit has been reached.");
    }

    const token = nextToken++;
    records.push({ token, name: name.trim(), phone: phone.trim(), status: "waiting" });
    return { ok: true, token };
  }

  function cancel(token) {
    const record = records.find(item => item.token === token);
    if (!record || record.status !== "waiting") {
      return refused("Only a waiting token can be cancelled.");
    }
    record.status = "cancelled";
    return { ok: true };
  }

  function callNext() {
    const record = records
      .filter(item => item.status === "waiting")
      .sort((a, b) => a.token - b.token)[0];
    if (!record) {
      return refused("There are no patients waiting.");
    }
    record.status = "called";
    return { ok: true, token: record.token };
  }

  function getTokens() {
    return records.map(item => ({ ...item }));
  }

  return { book, cancel, callNext, getTokens };
}

// Page controls, display, and localStorage persistence for clinic tokens.
const STORAGE_KEY = "clinicTokens";
const bookingForm = document.getElementById("booking-form");
const cancelForm = document.getElementById("cancel-form");
const callNextButton = document.getElementById("call-next");
const message = document.getElementById("message");
const tokenList = document.getElementById("token-list");

function isAllowedPhoneNumber(phone) {
  return /^(?:03\d{9}|\+(?!92)[1-9]\d{7,14})$/.test(phone.trim());
}

function isTokenList(value) {
  return Array.isArray(value) && value.every(item =>
    item && Number.isInteger(item.token) && item.token > 0 &&
    typeof item.name === "string" && typeof item.phone === "string" &&
    ["waiting", "called", "cancelled"].includes(item.status)
  );
}

let savedTokens = [];
let loadWarning = "";
try {
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored !== null) {
    const parsed = JSON.parse(stored);
    if (!isTokenList(parsed)) throw new Error("Saved token data has an invalid format.");
    savedTokens = parsed;
  }
} catch (error) {
  loadWarning = "Saved tokens could not be read. The page started with an empty list.";
}

let clinic = createClinic({ tokens: savedTokens });

function showMessage(text, kind) {
  message.textContent = text;
  message.dataset.kind = kind;
}

function renderTokens() {
  const tokens = clinic.getTokens();
  if (tokens.length === 0) {
    tokenList.innerHTML = '<p class="empty">No tokens have been booked yet.</p>';
    return;
  }

  const table = document.createElement("table");
  const head = document.createElement("thead");
  head.innerHTML = "<tr><th>Token</th><th>Name</th><th>Phone</th><th>Status</th></tr>";
  const body = document.createElement("tbody");
  tokens.forEach(item => {
    const row = document.createElement("tr");
    [item.token, item.name, item.phone, item.status].forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = String(value);
      row.appendChild(cell);
    });
    body.appendChild(row);
  });
  table.append(head, body);
  tokenList.replaceChildren(table);
}

function performAction(action, successMessage) {
  const previousTokens = clinic.getTokens();
  const result = action();
  if (!result.ok) {
    showMessage(result.error, "error");
    return result;
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(clinic.getTokens()));
  } catch (error) {
    clinic = createClinic({ tokens: previousTokens });
    renderTokens();
    showMessage("The change could not be saved. Check browser storage and try again.", "error");
    return { ok: false, error: "The change could not be saved." };
  }

  renderTokens();
  showMessage(successMessage(result), "success");
  loadWarning = "";
  return result;
}

bookingForm.addEventListener("submit", event => {
  event.preventDefault();
  const formData = new FormData(bookingForm);
  const name = String(formData.get("name") || "");
  const phone = String(formData.get("phone") || "").trim();
  if (!isAllowedPhoneNumber(phone)) {
    showMessage("Enter a Pakistani number as 03XXXXXXXXX. Other international numbers must use + country-code format; Pakistani +92 numbers are not accepted.", "error");
    return;
  }
  const result = performAction(
    () => clinic.book({ name, phone }),
    booking => `Token ${booking.token} booked successfully.`
  );
  if (result.ok) bookingForm.reset();
});

cancelForm.addEventListener("submit", event => {
  event.preventDefault();
  const token = Number(new FormData(cancelForm).get("token"));
  const result = performAction(
    () => clinic.cancel(token),
    () => `Token ${token} cancelled.`
  );
  if (result.ok) cancelForm.reset();
});

callNextButton.addEventListener("click", () => {
  performAction(
    () => clinic.callNext(),
    result => `Calling token ${result.token}.`
  );
});

renderTokens();
if (loadWarning) showMessage(loadWarning, "error");



const DEMO_MEMBER_CODE = "GLOBE-DEMO";
const DEMO_PRESIDENT_CODE = "PRESIDENT-DEMO";

const loginScreen = document.getElementById("loginScreen");
const appScreen = document.getElementById("appScreen");
const codeInput = document.getElementById("accessCode");
const loginButton = document.getElementById("loginButton");
const errorMessage = document.getElementById("errorMessage");

let currentRole = "member";

function login() {
  const code = codeInput.value.trim();

  if (code === DEMO_MEMBER_CODE) {
    currentRole = "member";
    openApp();
  } else if (code === DEMO_PRESIDENT_CODE) {
    currentRole = "president";
    openApp();
  } else {
    errorMessage.textContent = "Invalid invitation code. Please try again.";
  }
}

function openApp() {
  loginScreen.hidden = true;
  appScreen.hidden = false;

  const presidentDesk = document.getElementById("presidentDesk");

  if (presidentDesk) {
    presidentDesk.hidden = currentRole !== "president";
  }

  const roleLabel = document.getElementById("roleLabel");

  if (roleLabel) {
    roleLabel.textContent =
      currentRole === "president" ? "President" : "Club Member";
  }
}

if (loginButton) {
  loginButton.addEventListener("click", login);
}

if (codeInput) {
  codeInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") login();
  });
}

function logout() {
  appScreen.hidden = true;
  loginScreen.hidden = false;
  codeInput.value = "";
  errorMessage.textContent = "";
}

const logoutButton = document.getElementById("logoutButton");

if (logoutButton) {
  logoutButton.addEventListener("click", logout);
}

// Save announcements on this device only.
const announcementInput = document.getElementById("announcementInput");
const announcementButton = document.getElementById("announcementButton");
const announcementList = document.getElementById("announcementList");

function loadAnnouncements() {
  if (!announcementList) return;

  const announcements = JSON.parse(
    localStorage.getItem("globalPerspectiveAnnouncements") || "[]"
  );

  announcementList.innerHTML = "";

  announcements.forEach((announcement) => {
    const item = document.createElement("li");
    item.textContent = announcement;
    announcementList.appendChild(item);
  });
}

if (announcementButton && announcementInput) {
  announcementButton.addEventListener("click", () => {
    if (currentRole !== "president") return;

    const message = announcementInput.value.trim();

    if (!message) return;

    const announcements = JSON.parse(
      localStorage.getItem("globalPerspectiveAnnouncements") || "[]"
    );

    announcements.unshift(message);

    localStorage.setItem(
      "globalPerspectiveAnnouncements",
      JSON.stringify(announcements)
    );

    announcementInput.value = "";
    loadAnnouncements();
  });
}

loadAnnouncements();

// Register the service worker.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .catch((error) => {
        console.error("Service worker registration failed:", error);
      });
  });
}


const gate = document.getElementById("gate");
const app = document.getElementById("app");
const codeForm = document.getElementById("codeForm");
const inviteCode = document.getElementById("inviteCode");
const gateMessage = document.getElementById("gateMessage");
const logoutBtn = document.getElementById("logoutBtn");
const adminTab = document.getElementById("adminTab");

let currentRole = "member";

const DEMO_CODES = {
  "MEMBER123#": "member",
  "PRESIDENT123": "president"
};
};

codeForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const code = inviteCode.value.trim().toUpperCase();
  const role = DEMO_CODES[code];

  if (!role) {
    gateMessage.textContent = "Invalid invitation code.";
    return;
  }

  currentRole = role;
  gate.classList.add("hidden");
  app.classList.remove("hidden");
  logoutBtn.classList.remove("hidden");
  adminTab.classList.toggle("hidden", role !== "president");

  document.getElementById("welcomeTitle").textContent =
    role === "president"
      ? "Welcome, President."
      : "Welcome to the community.";

  showView("home");
});

logoutBtn.addEventListener("click", function() {
  app.classList.add("hidden");
  gate.classList.remove("hidden");
  logoutBtn.classList.add("hidden");
  inviteCode.value = "";
  currentRole = "member";
});

function showView(name) {
  if (name === "admin" && currentRole !== "president") return;

  document.querySelectorAll(".view").forEach(view =>
    view.classList.add("hidden")
  );

  document.getElementById("view-" + name)?.classList.remove("hidden");

  document.querySelectorAll(".tab").forEach(tab =>
    tab.classList.toggle("active", tab.dataset.view === name)
  );
}

document.querySelectorAll("[data-view]").forEach(tab => {
  tab.addEventListener("click", () => showView(tab.dataset.view));
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => showView(button.dataset.go));
});

const members = [
  { name: "Club President", role: "President" },
  { name: "To be announced", role: "Vice-President" },
  { name: "To be announced", role: "Member" }
];

const memberList = document.getElementById("memberList");

members.forEach(member => {
  const item = document.createElement("article");
  item.className = "tile";
  item.textContent = member.name + " — " + member.role;
  memberList.appendChild(item);
});

const noticeForm = document.getElementById("noticeForm");
const noticeList = document.getElementById("noticeList");
const emptyNotices = document.getElementById("emptyNotices");

function renderNotices() {
  const notices = JSON.parse(localStorage.getItem("gpNotices") || "[]");
  noticeList.replaceChildren();
  emptyNotices.classList.toggle("hidden", notices.length > 0);

  notices.forEach(notice => {
    const item = document.createElement("article");
    item.className = "tile";

    const title = document.createElement("h3");
    title.textContent = notice.title;

    const date = document.createElement("p");
    date.textContent = notice.date;

    const body = document.createElement("p");
    body.textContent = notice.body;

    item.append(title, date, body);
    noticeList.appendChild(item);
  });
}

noticeForm.addEventListener("submit", function(event) {
  event.preventDefault();
  if (currentRole !== "president") return;

  const notices = JSON.parse(localStorage.getItem("gpNotices") || "[]");

  notices.unshift({
    title: document.getElementById("noticeTitle").value.trim(),
    date: document.getElementById("noticeDate").value.trim(),
    body: document.getElementById("noticeBody").value.trim()
  });

  localStorage.setItem("gpNotices", JSON.stringify(notices));
  noticeForm.reset();
  renderNotices();
});

renderNotices();

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .catch(console.error);
  });
}

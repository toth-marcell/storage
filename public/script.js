if (localStorage.getItem("token")) {
  document.getElementById("loggedIn").style.display = "block";
  document.getElementById("notLoggedIn").style.display = "none";
  const unitList = document.getElementById("unitList");
  fetch("/api/unit", {
    headers: {
      authorization: localStorage.getItem("token"),
    },
  })
    .then((r) => r.json())
    .then((units) => {
      console.log(units);
    });
} else {
  document.getElementById("loggedIn").style.display = "none";
  document.getElementById("notLoggedIn").style.display = "block";
}

const infoDialog = document.getElementById("infoDialog");
const infoDialogText = document.getElementById("infoDialogText");
const infoDialogArticle = document.getElementById("infoDialogArticle");

async function register(e) {
  const result = await fetch("/api/register", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(Object.fromEntries(new FormData(e.target))),
  });
  const body = await result.json();
  infoDialogText.innerText = body.msg;
  if (result.ok) {
    infoDialogArticle.style.borderColor = "#398712";
    infoDialog.showModal();
  } else {
    infoDialogArticle.style.borderColor = "#D93526";
    infoDialog.showModal();
    infoDialog.addEventListener(
      "close",
      (e) => document.getElementById("registerDialog").showModal(),
      { once: true }
    );
  }
}

async function login(e) {
  const result = await fetch("/api/login", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(Object.fromEntries(new FormData(e.target))),
  });
  const body = await result.json();
  infoDialogText.innerText = body.msg;
  if (result.ok) {
    localStorage.setItem("token", body.token);
    infoDialogArticle.style.borderColor = "#398712";
    infoDialog.showModal();
    infoDialog.addEventListener("close", (e) => location.reload(), {
      once: true,
    });
  } else {
    infoDialogArticle.style.borderColor = "#D93526";
    infoDialog.showModal();
    infoDialog.addEventListener(
      "close",
      (e) => document.getElementById("loginDialog").showModal(),
      { once: true }
    );
  }
}

async function logout() {
  localStorage.removeItem("token");
  location.reload();
}

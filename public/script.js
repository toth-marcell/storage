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
      for (const unit of units) {
        const li = document.createElement("li");
        li.innerText = `${unit.area} (id ${unit.id}) (tulaj ${unit.User.username} (id ${unit.User.id}))`;
        const deleteButton = document.createElement("button");
        deleteButton.innerText = "🗑️";
        deleteButton.onclick = async () => {
          await fetch(`/api/unit/${unit.id}`, {
            method: "DELETE",
            headers: {
              authorization: localStorage.getItem("token"),
            },
          });
          location.reload();
        };
        li.appendChild(deleteButton);
        unitList.appendChild(li);
      }
    });
  const itemList = document.getElementById("itemList");
  fetch("/api/item", {
    headers: {
      authorization: localStorage.getItem("token"),
    },
  })
    .then((r) => r.json())
    .then((items) => {
      for (const item of items) {
        const li = document.createElement("li");
        li.innerText = `${item.count} db ${item.name} (id ${item.id}) (raktár id ${item.Unit.id})`;
        const deleteButton = document.createElement("button");
        deleteButton.innerText = "🗑️";
        deleteButton.onclick = async () => {
          await fetch(`/api/item/${item.id}`, {
            method: "DELETE",
            headers: {
              authorization: localStorage.getItem("token"),
            },
          });
          location.reload();
        };
        li.appendChild(deleteButton);
        itemList.appendChild(li);
      }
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

async function newUnit(e) {
  const result = await fetch("/api/unit", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      authorization: localStorage.getItem("token"),
    },
    body: JSON.stringify(Object.fromEntries(new FormData(e.target))),
  });
  const body = await result.json();
  infoDialogText.innerText = body.msg;
  if (result.ok) {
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
      (e) => document.getElementById("newUnitDialog").showModal(),
      { once: true }
    );
  }
}

async function newItem(e) {
  const result = await fetch("/api/item", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      authorization: localStorage.getItem("token"),
    },
    body: JSON.stringify(Object.fromEntries(new FormData(e.target))),
  });
  const body = await result.json();
  infoDialogText.innerText = body.msg;
  if (result.ok) {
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
      (e) => document.getElementById("newItemDialog").showModal(),
      { once: true }
    );
  }
}

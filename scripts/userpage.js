// console.log(localStorage.getItem("token"));

const burgerBtn = document.getElementById("burgerBtn");
const navBar = document.querySelector(".navBar");

let isOpen = false;

burgerBtn.addEventListener("click", () => {
  isOpen = !isOpen;

  navBar.classList.toggle("active");

  if (isOpen) {
    burgerBtn.innerHTML = `
                <img
              style="width: 50px; height: 50px"
              src="/assets/icons/xmark-solid.svg"
              alt=""
            />`;
  } else {
    burgerBtn.innerHTML = `
                <img
              style="width: 50px; height: 50px"
              src="/assets/icons/bars-solid.svg"
              alt=""
            />`;
  }
});

document.querySelectorAll(".navBar a").forEach((link) => {
  link.addEventListener("click", () => {
    navBar.classList.remove("active");
    burgerBtn.innerHTML = `
                <img
              style="width: 50px; height: 50px"
              src="/assets/icons/bars-solid.svg"
              alt=""
            />`;
    isOpen = false;
  });
});
// ---------------------------------------
const regBtn = document.querySelector("#regBtn");
const signInBtn = document.querySelector("#signInBtn");

regBtn.addEventListener("click", () => {
  regForm.classList.remove("hidden");
  signInForm.classList.add("hidden");
});
signInBtn.addEventListener("click", () => {
  regForm.classList.add("hidden");
  signInForm.classList.remove("hidden");
});

// ------------------------------

// const text = "მყავს 3 კატა და 12 ძაღლი";
// const regex = /\d+/g;

// console.log(regex.test(text));
// console.log(text.replace(regex, "33"));
// console.log(text.match(regex));

// regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*]).{8,}$/;

// regEmail.addEventListener("input", () => {
//   if (emailRegex.test(regEmail.value)) {
//     regEmail.style.outlineColor = "green";
//   } else {
//     regEmail.style.outlineColor = "red";
//   }
// });
// regPassword.addEventListener("input", () => {
//   if (passwordRegex.test(regPassword.value)) {
//     regPassword.style.outlineColor = "green";
//   } else {
//     regPassword.style.outlineColor = "red";
//   }
// });

const regFirstName = document.querySelector("#regFirstName");
const regLastName = document.querySelector("#regLastName");
const regEmail = document.querySelector("#regEmail");
const regPassword = document.querySelector("#regPassword");
const regNumber = document.querySelector("#regNumber");
const regReset = document.querySelector("#regReset");
const regSubmit = document.querySelector("#regSubmit");
const regForm = document.querySelector("#regForm");
const signInForm = document.querySelector("#signInForm");

regSubmit.addEventListener("click", (e) => {
  e.preventDefault();
  userRegister();
});

async function userRegister() {
  const regData = {
    phoneNumber: regNumber.value,
    password: regPassword.value,
    email: regEmail.value,
    firstName: regFirstName.value,
    lastName: regLastName.value,
    role: "user",
  };

  let resp = await fetch("https://rentcar.stepprojects.ge/api/Users/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(regData),
  });

  if (!resp.ok) {
    let msg = await resp.text();
    alert(msg);
    return;
  }

  let data = await resp.json();

  console.log(data);
  regForm.reset();
}

// sign in section

const signInNumber = document.querySelector("#signInNumber");
const signInPassword = document.querySelector("#signInPassword");
const signInSubmit = document.querySelector("#signInSubmit");

signInSubmit.addEventListener("click", (e) => {
  e.preventDefault();
  userSignIn();
});

async function userSignIn() {
  const signInData = {
    phoneNumber: signInNumber.value,
    password: signInPassword.value,
    email: "string",
    firstName: "string",
    lastName: "string",
    role: "user",
  };

  let resp = await fetch("https://rentcar.stepprojects.ge/api/Users/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(signInData),
  });

  if (!resp.ok) {
    let msg = await resp.text();
    alert(msg);
    return;
  }

  let data = await resp.json();

  console.log(data);
  console.log(data.token);
  localStorage.setItem("token", data.token);
  signInForm.reset();
  location.reload();
}

// Language section

const userGreet = document.querySelector("#userGreetId");
const langSelect = document.querySelector("#langSelectId");

function changeLang(lang) {
  if (lang === "EN") {
    userGreet.textContent = "USER PAGE";
  } else if (lang === "KA") {
    userGreet.textContent = "მომხმარებლის გვერდი";
  }
  localStorage.setItem("lang", lang);
}

langSelect.addEventListener("change", () => changeLang(langSelect.value));

if (localStorage.getItem("lang")) {
  changeLang(localStorage.getItem("lang"));
}

// console.log(localStorage.getItem("lang"));
// console.log(localStorage.getItem("lang1"));

// localStorage.removeItem("some1")
// localStorage.clear()

if (localStorage.getItem("token")) {
  regForm.classList.add("hidden");
  signInForm.classList.add("hidden");
  document.querySelector("#signInBtn").classList.add("hidden");
  document.querySelector("#regBtn").classList.add("hidden");

  const greet = document.createElement("h2");
  greet.textContent = "თქვენ შეხვედით სისტემაში";

  const logoutBtn = document.createElement("button");
  logoutBtn.textContent = "გამოსვლა";

  logoutBtn.addEventListener("click", () => {
    localStorage.removeItem("token");
    location.reload();
  });
  document.querySelector("main").append(greet, logoutBtn);
}

console.log(navigator);
console.log(navigator.language);

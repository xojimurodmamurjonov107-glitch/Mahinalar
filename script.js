const models = [
  { name: "Velo R Competition", tag: "High Performance Coupe", price: 78000, img: "images (22).jfif" },
  { name: "Velo GT Coupe", tag: "Grand Touring Coupe", price: 64500, img: "images (21).jfif" },
  { name: "Velo X Touring", tag: "Premium Sport Utility", price: 59900, img: "images (20).jfif" },
  { name: "Velo E Electric", tag: "All-Electric Sedan", price: 72300, img: "images (19).jfif" }
];

const colors = [
  { name: "Black", hex: "#111111" },
  { name: "White", hex: "#f1f1f1" },
  { name: "Red", hex: "#c8102e" },
  { name: "Blue", hex: "#1c3f94" },
  { name: "Grey", hex: "#7a7d80" }
];

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

menuBtn.onclick = function () {
  navLinks.classList.toggle("open");
};

navLinks.onclick = function () {
  navLinks.classList.remove("open");
};

const slides = document.querySelectorAll(".slide");
const current = document.getElementById("current");
let index = 0;

function showSlide(n) {
  slides[index].classList.remove("active");
  index = (n + slides.length) % slides.length;
  slides[index].classList.add("active");
  current.textContent = "0" + (index + 1);
}

document.getElementById("nextBtn").onclick = function () {
  showSlide(index + 1);
};

document.getElementById("prevBtn").onclick = function () {
  showSlide(index - 1);
};

setInterval(function () {
  showSlide(index + 1);
}, 6000);

const modelGrid = document.getElementById("modelGrid");
const modelSelect = document.getElementById("modelSelect");
const colorsBox = document.getElementById("colors");
let colorIndex = 0;

for (let i = 0; i < models.length; i++) {
  const m = models[i];

  const card = document.createElement("div");
  card.className = "model-card";
  card.innerHTML =
    '<img src="' + m.img + '" alt="' + m.name + '">' +
    '<div class="model-info">' +
    "<h3>" + m.name + "</h3>" +
    "<p>" + m.tag + "</p>" +
    "<span>From $" + m.price.toLocaleString() + "</span>" +
    "</div>";

  card.onclick = function () {
    modelSelect.value = i;
    updateConfig();
    document.getElementById("configurator").scrollIntoView();
  };

  modelGrid.appendChild(card);

  const option = document.createElement("option");
  option.value = i;
  option.textContent = m.name;
  modelSelect.appendChild(option);
}

for (let i = 0; i < colors.length; i++) {
  const c = document.createElement("span");
  c.className = "color";
  c.style.background = colors[i].hex;

  if (i === 0) {
    c.classList.add("active");
  }

  c.onclick = function () {
    colorIndex = i;
    const all = document.querySelectorAll(".color");
    for (let j = 0; j < all.length; j++) {
      all[j].classList.remove("active");
    }
    c.classList.add("active");
    updateConfig();
  };

  colorsBox.appendChild(c);
}

function updateConfig() {
  const m = models[modelSelect.value];
  document.getElementById("configImg").src = m.img;
  document.getElementById("configName").textContent = m.name;
  document.getElementById("configTag").textContent = m.tag;
  document.getElementById("configPrice").textContent = "$" + m.price.toLocaleString();
  document.getElementById("colorName").textContent = colors[colorIndex].name;
}

modelSelect.onchange = updateConfig;
updateConfig();

document.getElementById("requestBtn").onclick = function () {
  const m = models[modelSelect.value];
  document.getElementById("message").value =
    "I would like more information about the " + m.name + " in " + colors[colorIndex].name + ".";
  document.getElementById("contact").scrollIntoView();
};

const form = document.getElementById("form");
const status = document.getElementById("status");

form.onsubmit = function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || message === "" || email.indexOf("@") === -1) {
    status.className = "status error";
    status.textContent = "Please fill in all fields correctly.";
    return;
  }

  status.className = "status ok";
  status.textContent = "Thank you, " + name + "! We will contact you soon.";
  form.reset();
};
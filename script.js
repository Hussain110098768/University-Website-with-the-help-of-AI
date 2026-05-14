// Mobile menu
function toggleMenu() {
  const nav = document.getElementById("nav");
  nav.classList.toggle("open");
}

// Admission form fake submit
const form = document.querySelector("form");

if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    alert("Your query has been submitted successfully!");
    form.reset();
  });
}

// Smooth scroll for navbar links
document.querySelectorAll("nav a").forEach(function (link) {
  link.addEventListener("click", function () {
    const nav = document.getElementById("nav");
    nav.classList.remove("open");
  });
});

// Search departments
function searchDepartments() {
  const input = document.getElementById("departmentSearch").value.toLowerCase();
  const departments = document.querySelectorAll(".dept");

  departments.forEach(function (dept) {
    const text = dept.innerText.toLowerCase();

    if (text.includes(input)) {
      dept.style.display = "block";
    } else {
      dept.style.display = "none";
    }
  });
}

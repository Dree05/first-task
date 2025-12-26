const header = document.getElementById("header");
const hero = document.getElementById("hero");

fetch("./navbar.html").then((response) => {
  return response.text();
}).then((data) => {
  header.innerHTML = data;
});

fetch("./hero.html").then((response) => {
  return response.text();
}).then((data) => {
  hero.innerHTML = data;
});
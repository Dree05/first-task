const navbar = document.getElementById("navbar");
const hero = document.getElementById("hero");
const footer = document.getElementById("footer");

fetch("komponen/navbar.html").then(snap => snap.text()).then(result => {
    navbar.innerHTML = result;
})

fetch("komponen/hero.html").then(snap => snap.text()).then(result => {
    hero.innerHTML = result;
})

fetch("komponen/footer.html").then(snap => snap.text()).then(result => {
    footer.innerHTML = result;
});

function myFunction() {
  var x = document.getElementById("myTopnav");
  if (x.className === "topnav") {
    x.className += " responsive";
  } else {
    x.className = "topnav";
  }
}
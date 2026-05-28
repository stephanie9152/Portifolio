
const text = "Analista de Sistemas";
let index = 0;

function typeEffect() {
  const element = document.getElementById("typing");
  if (index < text.length) {
    element.innerHTML += text.charAt(index);
    index++;
    setTimeout(typeEffect, 100);
  }
}
document.addEventListener("DOMContentLoaded", typeEffect);


document.getElementById("btnSobre").addEventListener("click", () => {
  const sobre = document.getElementById("sobre");
  sobre.style.display = "block";
  sobre.scrollIntoView({ behavior: "smooth" });
});


document.getElementById("btnProjetos").addEventListener("click", () => {
  const projetos = document.getElementById("projetos");
  projetos.style.display = "block";
  projetos.scrollIntoView({ behavior: "smooth" });
});
   
document.getElementById("projetos-btn ").addEventListener("click", () => {
  const projetos = document.getElementById("projetos");
  projetos.style.display = "block";
  projetos.scrollIntoView({ behavior: "smooth" });
});
   
document.getElementById("projetos-btn ").addEventListener("click", () => {
  const projetos = document.getElementById("projetos");
  projetos.style.display = "block";
  projetos.scrollIntoView({ behavior: "smooth" });
});         

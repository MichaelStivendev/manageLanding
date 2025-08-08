const btnMenu = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");
const body = document.querySelector("body");
const menuImg = document.querySelector(".menu-toggle img");
const tabs = document.querySelectorAll(".dot");
const textimonialCards = document.querySelectorAll(".testimonial-item");
const parent = document.querySelector(".testimonial-card");
const input = document.querySelector(".email-input");
const errorMsg = document.querySelector(".error-ms");
const btnemail = document.querySelector(".email-button");


btnemail.addEventListener("click",()=>{
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  let email = input.value.trim();

  if (!emailRegex.test(email)) {
    input.style.border = "2px solid red";
    errorMsg.classList.add("activo");
  }else{
    input.style.border = "2px solid green";
    errorMsg.classList.remove("activo")
  }
  
})


btnMenu.addEventListener("click", toggleMenu);

function toggleMenu() {
  // Toggle de clases principales
  const isOpen = menu.classList.toggle("open");
  body.classList.toggle("no-scroll");
  btnMenu.classList.toggle("active");

  // Lógica condicional basada en el estado
  if (isOpen) {
    // Menú abierto
    menu.style.pointerEvents = "auto";
    menuImg.setAttribute("src", "images/icon-close.svg");
    menuImg.setAttribute("alt", "Cerrar menú");
  } else {
    // Menú cerrado
    menu.style.pointerEvents = "none";
    menuImg.setAttribute("src", "images/icon-hamburger.svg");
    menuImg.setAttribute("alt", "Abrir menú");
  }
}

document.addEventListener("click", (e) => {
  const ul = document.querySelectorAll(".menu ul li");

  ul.forEach((li) => {
    li.addEventListener("click", () => toggleMenu());
  });

  if (e.target == menu) {
    toggleMenu();
  }
});

let threshold = 50;
let isSwipe = false;
let currentSlide = 0;
let slidesPerView = 1;
let sizeWindow = 0;



window.addEventListener("DOMContentLoaded",()=>{
  sizeWindow = window.innerWidth;
  resize(sizeWindow);
});

window.addEventListener("resize",()=>{
   sizeWindow =  window.innerWidth;
   resize(sizeWindow);
});

function resize(size){
   if (size > 1000) {
    slidesPerView = 3;
   }else{
    slidesPerView =1;
   }
}

parent.addEventListener("pointerdown", (e) => {
  let startX = e.clientX;
   isSwipe = true; 
  const handleTouchMove = (e) => {
    if (!isSwipe) return;
    let deltaX = e.clientX - startX;

    if (Math.abs(deltaX) > threshold) {
      isSwipe = true;
    }
    if (isSwipe) {
      const slider = -(currentSlide * (100 / slidesPerView));
      newPosition = slider + (deltaX / parent.offsetWidth) * 100;
      parent.style.transform = `translateX(${newPosition}%)`;
    }
  };

  const handleTouchEnd = (e) => {
    if (!isSwipe) return;
    isSwipe = false;
    let currenX = e.clientX - startX;

    if (currenX > 0) {
      currentSlide--;
      if (currentSlide < 0) {
        currentSlide = 0;
      }
      let slider = -(currentSlide * (100 / slidesPerView));
      parent.style.transform = `translateX(${slider}%)`;
    } else {
      currentSlide++;
      let maxSlide = tabs.length - slidesPerView;

      if (currentSlide > maxSlide) {
        currentSlide = maxSlide;
      }

      if (currentSlide < 0) {
        currentSlide = 0;
      }
      if (currentSlide > tabs.length - 1) {
        currentSlide = tabs.length - 1;
      }

      let slider = -(currentSlide * (100 / slidesPerView));
      parent.style.transform = `translateX(${slider}%)`;
    }
    tabs.forEach((tab) => {
      tab.dataset.tab == Math.abs(currentSlide) + 1
        ? tab.classList.add("active")
        : tab.classList.remove("active");
    });
    document.removeEventListener("pointermove", handleTouchMove);
    document.removeEventListener("pointerup", handleTouchEnd);
  };

  document.addEventListener("pointermove", handleTouchMove, { passive: false });
  document.addEventListener("pointerup", handleTouchEnd, { passive: false });
});


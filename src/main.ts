import "./style.css";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
<div class="main">
  <header class="mobile-head" role="banner">
    <img class="close" src="assets/icon-close.svg" aria-label="Close Menu"/>
      <div class="headings">
        <span>home</span>
        <span>shop</span>
        <span>about</span>
        <span>contact</span> 
      </div>
  </header>

     <div class="mobile-button">
          <img class="burger" src="assets/icon-hamburger.svg" />
          <img class="logo" src="assets/logo.svg"/>
        </div>
  
  <div class="overlay"></div> 

  <div class="wrapper">
    <div class="top-slide">
          <header>
            <img class="logo" src="assets/logo.svg"/>
            <div class="headings">
              <span>home</span>
              <span>shop</span>
              <span>about</span>
              <span>contact</span> 
            </div>
          </header>

   
      <div class="slide-container">
        <div class="mobile-arrows">
            <div class="arrow-left" aria-label="Previous Slide"><img alt="back" src="assets/icon-angle-left.svg" /></div>
            <div class="arrow-next" aria-label="Next Slide"><img alt="next" src="assets/icon-angle-right.svg" /></div>
          </div>
        <div class="slider">
          <div class="slide">
            <div class="img img-1" data-index="0" aria-label="image 1"></div>
          </div>
          <div class="slide">
            <div class="img img-2" data-index="1" aria-label="image 2"></div>
          </div>
          <div class="slide">
            <div class="img img-3" data-index="2" aria-label="image 3"></div>
          </div>
        </div>
      </div>
      

      <div class="text-section">
        <section>
          <h1>Discover innovative ways to decorate</h1>
          <p>We provide unmatched quality, comfort, and style for property owners across the country. Our experts combine form and function in bringing your vision to life. Create a room in your own style with our collection and make your property a reflection of you and what you love.</p>
          <div class="shop-text">
            <span class="shop-spacing"><span>SHOP</span>  <span>NOW</span> <img alt="link" src="assets/icon-arrow.svg"/></span>
          </div> 
        </section>
        <div class="arrows">
          <div class="arrow-left" aria-label="Previous Slide"><img alt="back" src="assets/icon-angle-left.svg" /></div>
          <div class="arrow-next" aria-label="Next Slide"><img alt="next" src="assets/icon-angle-right.svg" /></div>
        </div>
      </div>    
    </div>
    <div class="bottom-slide">
      <div role="img" aria-label="Left image" class="left-img"></div>
      <div class="bottom-center"><section><h3>ABOUT OUR FURNITURE</h3><p>Our multifunctional collection blends design and function to suit your individual taste. Make each room unique, or pick a cohesive theme that best express your intrests and what inspires you. Find the furnuture pieces you need, from traditional to contemporay styles or anything in between. Product specialists are available to help you create your dream space.</p></section></div>
      <div role="img" aria-label="Right image" class="right-img"></div>
    </div>
  </div>
  </div>
`;

const slides = document.getElementsByClassName("slide").length;
const slider = document.querySelector<HTMLDivElement>(".slider")!;
const prevButtons = document.querySelectorAll(".arrow-left");
const nextButtons = document.querySelectorAll(".arrow-next");

let currentIndex = 0;

function showSlide(index: number) {
  if (index >= slides) {
    currentIndex = 0;
  } else if (index < 0) {
    currentIndex = slides - 1;
  } else {
    currentIndex = index;
  }
  slider.style.transform = `translateX(-${currentIndex * 100}%)`;
}

function nextSlide() {
  showSlide(currentIndex + 1);
}

function prevSlide() {
  showSlide(currentIndex - 1);
}

prevButtons.forEach((btn) => btn.addEventListener("click", prevSlide));
nextButtons.forEach((btn) => btn.addEventListener("click", nextSlide));

const burgerMenu = document.querySelector<HTMLDivElement>(".mobile-button")!;
const mobileHeader = document.querySelector<HTMLDivElement>(".mobile-head")!;
const closeMenuBtn = document.querySelector<HTMLDivElement>(".close")!;
const overlay = document.querySelector(".overlay")!;

function openMenu() {
  mobileHeader.classList.add("open");
  overlay.classList.add("active");
}

function closeMenu() {
  mobileHeader.classList.remove("open");
  overlay.classList.remove("active");
}

burgerMenu.addEventListener("click", openMenu);
closeMenuBtn.addEventListener("click", closeMenu);
overlay.addEventListener("click", closeMenu);


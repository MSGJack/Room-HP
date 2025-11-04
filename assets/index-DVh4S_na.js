(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))n(e);new MutationObserver(e=>{for(const s of e)if(s.type==="childList")for(const o of s.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function v(e){const s={};return e.integrity&&(s.integrity=e.integrity),e.referrerPolicy&&(s.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?s.credentials="include":e.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function n(e){if(e.ep)return;e.ep=!0;const s=v(e);fetch(e.href,s)}})();document.querySelector("#app").innerHTML=`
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
`;const l=document.getElementsByClassName("slide").length,m=document.querySelector(".slider"),p=document.querySelectorAll(".arrow-left"),g=document.querySelectorAll(".arrow-next");let t=0;function c(i){i>=l?t=0:i<0?t=l-1:t=i,m.style.transform=`translateX(-${t*100}%)`}function f(){c(t+1)}function h(){c(t-1)}p.forEach(i=>i.addEventListener("click",h));g.forEach(i=>i.addEventListener("click",f));const y=document.querySelector(".mobile-button"),d=document.querySelector(".mobile-head"),b=document.querySelector(".close"),r=document.querySelector(".overlay");function w(){d.classList.add("open"),r.classList.add("active")}function u(){d.classList.remove("open"),r.classList.remove("active")}y.addEventListener("click",w);b.addEventListener("click",u);r.addEventListener("click",u);

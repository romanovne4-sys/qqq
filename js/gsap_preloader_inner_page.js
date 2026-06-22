
window.addEventListener('load', () => {
  window.scrollTo(0, 0);
});


document.addEventListener("DOMContentLoaded", () => {




gsap.set(
  ".header_nav .overflow-hidden > div, .contact_and_lang .overflow-hidden > div, roof_studio .overflow-hidden > div",
  {
    x: "-100%"
  }
);


const title_inner_page = gsap.timeline();


title_inner_page.to('.all_content', {
   opacity: 1,
  duration: 0.000001,
  ease: "power4.out"
})


.to(".header_nav .overflow-hidden > div, .contact_and_lang .overflow-hidden > div", {
 x: "0",
  duration: 1,
  stagger: 0.1,
  ease: "power4.out"
})




.from('.title-inner-page', {
  opacity: 0,

  duration: 2,
  filter: "blur(5px)",
  ease: "power4.out"
},"-=0.4")



const preloader_about_time_line = gsap.timeline();

gsap.set('.text-about', {

  filter: "blur(5px)",

});





preloader_about_time_line.to('.text-about', {
  delay:1.5,
  opacity: 1,
  duration: 2,
  filter: "blur(0px)",
  ease: "power4.out"
}, "")



});
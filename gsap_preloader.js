const box = document.querySelector("#box");
const preloader_overplay = document.querySelector("#preloader_overplay");

const preloader_time_line = gsap.timeline();


gsap.set(".logo .overflow-hidden > div", {
  x: '100%',

});

gsap.set(
  ".header_nav .overflow-hidden > div, .contact_and_lang .overflow-hidden > div, roof_studio .overflow-hidden > div",
  {
    x: "-100%"
  }
);


gsap.set(box, {
  scaleX: 0.1,
  rotation: -90
});

preloader_time_line.to(box, {
  scaleX: 1, 
  duration: 1,
  ease: "power4.out"
})


.to(box, {
  delay: 0.2,
  rotation: 0, 
  duration: 1,
  ease: "power4.out"
})

.to(box, {
  delay: 0.5,
  backgroundColor: "#C6C6CE",
  duration: 1,
  ease: "power4.out"
})


.to(preloader_overplay, {
  backgroundColor: "#000000",
  duration: 1,
  ease: "power4.out"
}, "<")

.to(box, {
   width: "100%",
  duration: 1,
  ease: "power4.out"
})

.to(box, {
   height: "100%",
  duration: 0.5,
  ease: "power4.out"
})

.to(".logo .overflow-hidden > div", {
   x: "0",
  duration: 1,
  stagger: 0.1,
  ease: "power4.out"
})


.to(".header_nav .overflow-hidden > div, .contact_and_lang .overflow-hidden > div", {
 x: "0",
  duration: 1,
  stagger: 0.1,
  ease: "power4.out"
}, "-=1")

.to(".video_block", {
  opacity: "1",
  duration: 1,
  ease: "power4.out"
}, "-=1")


.to("#preloader_overplay", {
  visibility: "hidden",


})




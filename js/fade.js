import Highway from '@dogstudio/highway';
import { gsap } from 'gsap';
// Fade
class Fade extends Highway.Transition {


  in({ from, to, done }) {
    // Reset Scroll
    window.scrollTo(0, 0);


    // Remove Old View
    from.remove();

    gsap.fromTo(to, {opacity: 0}, {opacity: 1, duration: 1, onComplete: done});
    var tl = gsap.timeline();
     tl.from(".logo", { 
      duration:2, 
      y: 30, 
      opacity: 0,
      stagger:0.5,
      ease:"power2.out",
      delay:0.3,
    });
    tl.from(".animate-this", { 
      duration:1, 
      y: 30, 
      opacity: 0,
      stagger:0.9,
      ease:"power2.out",
      delay:0.3,
    });

 
  
  


   // gsap.from('.content' ,{y:50 , duration:1.5, stagger:0.5, delay: '0.2', ease: "elastic.out(0.5, 0.3)"});

     // gsap.from('.anim2' ,{opacity:0, scale:0, duration:1, ease: "elastic.out(1, 0.5)"});

    // gsap.from(".edge-overlay", {scale:1.125, opacity:0, duration:2, repeat:-1, yoyo:true, delay:'0.3'})

  }

  
  out({ from, done }) {
    
  
  gsap.to(from, {opacity: 0, duration: 1, onComplete: done});
  var tl = gsap.timeline();
  tl.to(".loading-screen", {
        duration:1.4,
        width: "100%",
        left: "0%",
        ease: "expo.inOut",
        stagger:{
          grid: [4,8],
          from: "left",
          amount: 0.5
        },
        delay:0.2
    });
    tl.to(".loading-screen", {
        duration: 1.4,
        width: "100%",
        left: "100%",
        ease: "expo.inOut",
        stagger:{
          grid: [4,8],
          from: "right",
          amount: 0.5
        },
        delay:0.2
    });
    tl.set(".loading-screen", { left: "-100%" }, "+=0");
    const loaderTl = gsap.timeline();
      loaderTl.to(".loader", {
        duration:1,
        opacity:1,
        y:0,
        ease: "expo.inOut",
        delay:1
    });
    loaderTl.to(".loader", {
        duration: 1,
        opacity:0,
        y:-50,
        ease: "expo.inOut",
        delay:0.2
    });
    loaderTl.set(".loader", {y: -50, opacity: 0}, "+=1");




  }

}

export default Fade;
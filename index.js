import {map, preloadImages, preloadFonts} from './js/utils';
import Cursor from './js/cursor';
import { gsap } from "gsap";
import LocomotiveScroll from 'locomotive-scroll';
import Highway from '@dogstudio/highway';
import Fade from './js/fade';
import horizontalProjects from './js/projects';
// // Import Renderers

// Calculate 1vh value in pixels
// based on window inner height
var vh = window.innerHeight * 0.01;

// Set the CSS variable to the root element
// Which is equal to 1vh
document.documentElement.style.setProperty('--vh', vh + 'px');

// import CustomRenderer from './js/custom-renderer.js';
var tl = gsap.timeline();
tl.from(".animate-this", { 
      duration:1, 
      y: 30, 
      opacity: 0,
      stagger:0.5,
      ease:"power2.out",
      delay:0.3,
    });

  // Initialize custom cursor
const cursorEl = document.querySelector('.cursor');
const cursor = cursorEl ? new Cursor(cursorEl) : null;
const bindCursor = () => {
    if (!cursor) return;
    document.querySelectorAll('a').forEach(link => {
        link.addEventListener('mouseenter', () => cursor.enter());
        link.addEventListener('mouseleave', () => cursor.leave());
    });
};

// all images
const images = [...document.querySelectorAll('.content__img, images, img')];




// initialize Locomotive Scroll
const createScroll = (el) => new LocomotiveScroll({
    el,
    smooth: true,
    smartphone: {smooth: true},
    tablet: {smooth: true},
    reloadOnContextChange: true,
});
let lscroll = createScroll(document.querySelector('[data-scroll-container]') || document.querySelector('[data-router-view]'));
let stopProjects = horizontalProjects(document, lscroll);


// Call Highway.Core once.
const H = new Highway.Core({
  transitions: {
  default: Fade,
  }
  });

// Listen the `NAVIGATE_IN` event
// This event is sent everytime a `data-router-view` is added to the DOM Tree
H.on('NAVIGATE_IN', ({ to, trigger, location }) => {



  
});


// Listen the `NAVIGATE_END` event
// This event is sent everytime the `done()` method is called in the `in()` method of a transition
H.on('NAVIGATE_END', ({ to }) => {
    // The old page is gone, so rebuild smooth scrolling on the new one
    stopProjects();
    lscroll.destroy();
    lscroll = createScroll(document.querySelector('[data-scroll-container]') || to.view);
    bindCursor();
    stopProjects = horizontalProjects(to.view, lscroll);
    preloadImages().then(() => lscroll.update());
});

  // Preload images and fonts
Promise.all([preloadImages(), preloadFonts('api4rrx')]).then(() => {
    // Remove loader (loading class)
    document.body.classList.remove('loading');
    bindCursor();
    lscroll.update();
});

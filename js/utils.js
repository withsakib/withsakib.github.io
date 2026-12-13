// utils.js
// This file loads first, so the other scripts can use what is defined here.

// true if the visitor's device is set to "reduce motion".
// When it is true, we skip the animations.
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// typing.js
// The typing effect in the hero. "What I Do" stays fixed and only the word after it
// is typed out, held for a moment, deleted, and then swapped for the next word.

// Every script file is wrapped in a function like this, so its variables
// stay private and can't clash with the other files.
(function () {
  const typedText = document.getElementById("typed");
  if (!typedText) return;

  // Change this list to change what the hero says
  const words = ["Web Development", "Learning", "Problem Solving", "AI and Automations"];

  // Speeds in milliseconds
  const typeSpeed = 70;       // time per letter while typing
  const deleteSpeed = 35;     // time per letter while deleting
  const holdTime = 1600;      // how long a finished word stays on screen
  const pauseBetween = 300;   // short gap before the next word starts

  // If the visitor wants less motion, just show the first word and stop
  if (reduceMotion) {
    typedText.textContent = words[0];
    return;
  }

  let wordIndex = 0;       // which word we are on
  let letterCount = 0;     // how many letters of it are showing
  let isDeleting = false;

  function type() {
    const word = words[wordIndex];
    typedText.textContent = word.slice(0, letterCount);

    let delay = isDeleting ? deleteSpeed : typeSpeed;

    if (!isDeleting && letterCount === word.length) {
      // The word is fully typed: wait, then start deleting
      isDeleting = true;
      delay = holdTime;
    } else if (isDeleting && letterCount === 0) {
      // The word is fully deleted: move on to the next word
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = pauseBetween;
    } else {
      // Still going: add one letter, or remove one
      letterCount += isDeleting ? -1 : 1;
    }

    setTimeout(type, delay);
  }

  type();
})();

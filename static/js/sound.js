'use strict';

// sound effect
let collectSound = new Audio("sound/collect.mp3");
let attackSound = new Audio("sound/fight_1.wav");
let bgm = new Audio("sound/bgm.mp3");
let click = new Audio("sound/click.mp3")

bgm.loop = true;    
bgm.volume = 0.2;   

// play background music when click on the starting screen
document.addEventListener("click", function() {
  bgm.play()
  });
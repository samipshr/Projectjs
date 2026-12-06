'use strict';

// sound effect
let collectSound = new Audio("sound/collect.mp3");
let attackSound = new Audio("sound/fight.wav");
let bgm = new Audio("sound/bgm.mp3");
let click = new Audio("sound/click.mp3");
let defendSound = new Audio("sound/defend.wav");
let healSound = new Audio("sound/heal.wav");
let emptySound = new Audio("sound/empty.wav");
let runSound = new Audio("sound/run.wav");


bgm.loop = true;    
bgm.volume = 0.2;   

let mute = false;
// play background music when click on the starting screen
document.addEventListener("click", function() {
  if (!mute && bgm.paused)
    bgm.play();
  });

// pause bgm when click on the mute button
document.querySelector("#mute_btn").addEventListener("click",function(evt){
  evt.stopPropagation();
  mute = !mute;
  if (mute){
    bgm.pause();
  } else {
    bgm.play();
  }
});
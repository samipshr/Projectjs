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
collectSound.volume = 0.5;
attackSound.volume = 0.2;
click.volume = 0.5;
defendSound.volume = 0.5;
healSound.volume = 0.5;
emptySound.volume = 0.5;
runSound.volume = 0.5;


let mute = false;

// function to play sound effects
function playSound(sound) {
    if (!mute){
      sound.currentTime = 0; 
      sound.play();
    }
}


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
const btn1 = document.getElementById('btn1');
let audio1 = new Audio();   // Some browsers may not allow this 
audio1.src = 'bass 02.wav'; //  or disallow it for files not on the same server

const audioCtx = new (window.AudioContext);
// better const audioCtx = new AudioContent();

btn1.addEventListener('click', function() {
    audio1.play();
    audio1.addEventListener('playing', function() {
        console.log('audio1 started playing');
    })
    audio1.addEventListener('ended', function() {
        console.log('ended');
    })
})

const btn2 = document.getElementById('btn2');

btn2.addEventListener('click', playSound);
function playSound() {
    const oscillator = audioCtx.createOscillator();
    oscillator.connect(audioCtx.destination);
    oscillator.type = 'triangle';
    oscillator.start();
    setTimeout(function(){
        oscillator.stop();
    }, 1000);
}
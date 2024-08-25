const container = document.getElementById('container');
const canvas = document.getElementById('canvas1');
canvas.innerWidth = window.innerWidth;
canvas.height = window.innerHeight;
const ctx = canvas.getContext('2d');
let audioSource;
let analyzer;

container.addEventListener('click', function() {
    const audio1 = new Audio();   // Some browsers may not allow this 
    audio1.src = './bass 02.wav'; //  or disallow it for files not on the same server
    const audioCtx = new AudioContext();
    
    audio1.play();
    audioSource = audioCtx.createMediaElementSource(audio1);
    analyzer = audioCtx.createAnalyser();
    audioSource.connect(analyzer);
    analyzer.connect(audioCtx.destination);
    analyzer.fftSize = 64;
    const bufferLength = analyzer.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
   
    const barWidth = canvas.width/bufferLength;
    let barHeight;
    let x;

    function animate() {
        x = 0;
        ctx.clearRect(0,0, canvas.width, canvas.height);
        analyzer.getByteFrequencyData(dataArray);
        // at this point you have the data, so you can start drawing here...
        for (let i = 0; i < bufferLength; i++) {
            barHeight = dataArray[i];
            ctx.fillStyle = 'white';
            ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);
            x += barWidth;
        }
        requestAnimationFrame(animate);
    }
    animate();
});
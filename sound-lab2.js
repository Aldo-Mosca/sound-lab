const container = document.getElementById('container');
const canvas = document.getElementById('canvas1');
const file = document.getElementById('fileupload');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
const ctx = canvas.getContext('2d');
let audioSource;
let analyzer;
let analyzer2;

container.addEventListener('click', function() {
    const audio1 = new Audio();   // Some browsers may not allow this 
    audio1.src = './bass 02.wav'; //  or disallow it for files not on the same server
    const audioCtx = new AudioContext();
    
    audio1.play();
    audioSource = audioCtx.createMediaElementSource(audio1);
    analyzer = audioCtx.createAnalyser();
    audioSource.connect(analyzer);
    analyzer.connect(audioCtx.destination);
    analyzer.fftSize = 256;
    const bufferLength = analyzer.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
   
    const barWidth = canvas.width/2/bufferLength;
    let barHeight;
    let x;

    function animate() {
        x = 0;
        ctx.clearRect(0,0, canvas.width, canvas.height);
        analyzer.getByteFrequencyData(dataArray);
        // at this point you have the data, so you can start drawing here...
        drawVisualizer(bufferLength, x, barWidth, barHeight, dataArray);
        requestAnimationFrame(animate);
    }
    animate();
});

file.addEventListener('change', function() {
    const files = this.files;
    const audio1 = document.getElementById('audio1');
    audio1.src = URL.createObjectURL(files[0]);
    console.log("playing ", files[0]);
    audio1.load();
    audio1.play();

    const audioCtx = new AudioContext();
    audioSource = audioCtx.createMediaElementSource(audio1);
    analyzer2 = audioCtx.createAnalyser();
    audioSource.connect(analyzer2);
    analyzer2.connect(audioCtx.destination);
    analyzer2.fftSize = 256;
    const bufferLength = analyzer2.frequencyBinCount;
    const dataArray = new Uint8Array(bufferLength);
   
    //const barWidth = canvas.width/bufferLength;
    const barWidth = 20;
    let barHeight;
    let x;

    function animate() {
        x = 0;
        ctx.clearRect(0,0, canvas.width, canvas.height);
        analyzer2.getByteFrequencyData(dataArray);
        // at this^ point you have the data. You can start drawing here...
        drawVisualizer(bufferLength, x, barWidth, barHeight, dataArray);
        //rainbowShell1(bufferLength, x, barWidth, barHeight, dataArray);

        requestAnimationFrame(animate);
    }
    animate();
});

function drawVisualizer(bufferLength, x, barWidth, barHeight, dataArray) {
    // Your basic radial job
    for (let i = 0; i < bufferLength; i++) {
        barHeight = dataArray[i]; 
        ctx.save();
        ctx.translate(canvas.width/2, canvas.height/2);
        ctx.rotate(i + Math.PI * 8/ bufferLength);

        const hue = i * 1.5;
        ctx.fillStyle = 'hsl(' + hue + ',100%,' + barHeight/5 + '%)';
        ctx.fillRect(0,0, barWidth-5, barHeight);
        x += barWidth;
        ctx.restore();
    }
}

function rainbowShell1(bufferLength, x, barWidth, barHeight, dataArray) {
    // Your basic radial viz job
    for (let i = 0; i < bufferLength; i++) {
        barHeight = dataArray[i]; 
        ctx.save();
        ctx.translate(canvas.width/2, canvas.height/2);
        ctx.rotate(i * Math.PI * 8/ bufferLength);

        const hue = i * 10;
        ctx.fillStyle = 'hsl(' + hue + ',100%, 50%)';
        ctx.fillRect(0,0, barWidth, barHeight);
        x += barWidth;
        ctx.restore();
    }
}
function barVisualizer(bufferLength, x, barWidth, barHeight, dataArray) {
    for (let i = 0; i < bufferLength; i++) {
        barHeight = dataArray[i] * 2;
        const red = i * barHeight/30;
        const green = i/2;
        const blue = barHeight/10;
        // console.log('rgb(' + red + ',' + green + ',' + blue + ')');
        ctx.fillStyle = 'white';
        ctx.fillRect(canvas.width/2 - x, canvas.height - barHeight -30, barWidth, barHeight);

        ctx.fillStyle = 'rgb(' + red + ',' + green + ',' + blue + ')';
        ctx.fillRect(canvas.width/2 - x, canvas.height - barHeight, barWidth, barHeight);
        x += barWidth;
    }
    for (let i = 0; i < bufferLength; i++) {
        barHeight = dataArray[i] * 2;
        const red = i * barHeight/30;
        const green = i/2;
        const blue = barHeight/10;
        // console.log('rgb(' + red + ',' + green + ',' + blue + ')');
        ctx.fillStyle = 'white';
        ctx.fillRect(x, canvas.height - barHeight - 30, barWidth, barHeight);

        ctx.fillStyle = 'rgb(' + red + ',' + green + ',' + blue + ')';
        ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);
        x += barWidth;
    }
}
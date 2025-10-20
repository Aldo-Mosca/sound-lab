function main() {
    const canvas = document.getElementById('mycanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    class Bar {
        constructor(x, y, width, height, color, index){
            this.x = x;
            this.y = y;
            this.width = width;
            this.height = height;
            this.color = color;
            this.index = index;
        }
        update(micInput) {
            const sound = micInput * 700;
            if (sound > this.height){
                this.height = sound;
            } else {
                this.height -= this.height * 0.04;
            }
        }
        draw(context, volume) {
            let hue = 30;
            context.strokeStyle = 'hsl(' + hue * this.y + ',50%,' +  this.y * 0.05 + '%)';
            context.save();
            context.translate(0, 0);
            context.rotate(this.index * 0.9);
            context.scale(1 + volume * 0.7, 1 + volume * 0.7);
            // lines radiating out
            //context.moveTo(this.x, this.y);
            //context.lineTo(this.y, this.height);
            // Bezier curves
            context.beginPath();
            context.bezierCurveTo(80,80, this.height * 3, this.height, this.x, this.y * 0.92);
            context.stroke();

            // circles or rectangles at the end of each line above...
            context.strokeStyle = this.color;
            context.rotate(this.index * 0.3);
            // context.strokeRect(this.y, this.height, this.height/2, this.height);
            context.beginPath();
            context.arc(this.x, this.y, this.height * 0.2, 0, Math.PI * 2);
            context.stroke();

            context.restore();
        }
    }
    const fftSize = 512;
    const microphone = new Microphone(fftSize);
    let bars = [];
    let barWidth = canvas.width/(fftSize/2);    // Hardcoded from fftSize in microphone.js
    function createBars(){
        for (let i=0; i < (fftSize/2); i++) {     // Hardcode: half the size of fftSize in microphone.js
            let color = 'hsl(' + i * 2 + ' ,100%, 50%)';
            bars.push(new Bar(0, i * 1.5, 10, 50, color, i));
        }
    }
    createBars();
    let angle = 0;

    function animate() {
        if (microphone.initialized){
            ctx.clearRect(0,0,canvas.width, canvas.height);
            // read from mic
            // animate bars from mic data
            const samples = microphone.getSamples();
            const volume = microphone.getVolume();
            angle -= 0.01 + (volume * 0.05);
            ctx.save();
            ctx.translate(canvas.width/2, canvas.height/2);
            ctx.rotate(angle);
            bars.forEach(function(bar, i){
                bar.update(samples[i]);
                bar.draw(ctx,volume);
            });
            ctx.restore();
        }
        requestAnimationFrame(animate);
    }
    animate();
    window.addEventListener('resize', function() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    })
}

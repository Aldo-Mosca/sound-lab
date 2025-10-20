class AudioVisualizer {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        this.analyser = this.audioContext.createAnalyser();
        this.analyser.fftSize = 2048;
        this.bufferLength = this.analyser.frequencyBinCount;
        this.dataArray = new Uint8Array(this.bufferLength);
        
        // Ensure canvas fills container
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        const container = this.canvas.parentElement;
        this.canvas.width = container.clientWidth;
        this.canvas.height = container.clientHeight;
    }

    async setupAudio(stream) {
        const source = this.audioContext.createMediaStreamSource(stream);
        source.connect(this.analyser);
    }

    // Waveform visualization
    drawWaveform() {
        this.ctx.fillStyle = 'rgba(54, 66, 98, 0.2)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.analyser.getByteTimeDomainData(this.dataArray);
        
        this.ctx.lineWidth = 2;
        this.ctx.strokeStyle = 'rgb(255, 255, 255)';
        this.ctx.beginPath();

        const sliceWidth = this.canvas.width / this.bufferLength;
        let x = 0;

        for (let i = 0; i < this.bufferLength; i++) {
            const v = this.dataArray[i] / 128.0;
            const y = v * (this.canvas.height / 2);

            if (i === 0) {
                this.ctx.moveTo(x, y);
            } else {
                this.ctx.lineTo(x, y);
            }

            x += sliceWidth;
        }

        this.ctx.stroke();
    }

    // Circular visualization
    drawCircular() {
        this.ctx.fillStyle = 'rgba(54, 66, 98, 0.2)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.analyser.getByteFrequencyData(this.dataArray);
        
        const centerX = this.canvas.width / 2;
        const centerY = this.canvas.height / 2;
        const radius = Math.min(centerX, centerY) - 50;
        
        this.ctx.beginPath();
        for (let i = 0; i < this.bufferLength; i++) {
            const angle = (i * 2 * Math.PI) / this.bufferLength;
            const value = this.dataArray[i];
            const magnitude = (value / 255) * radius;
            
            const x = centerX + magnitude * Math.cos(angle);
            const y = centerY + magnitude * Math.sin(angle);
            
            if (i === 0) {
                this.ctx.moveTo(x, y);
            } else {
                this.ctx.lineTo(x, y);
            }
        }
        
        this.ctx.closePath();
        this.ctx.strokeStyle = 'rgb(255, 255, 255)';
        this.ctx.lineWidth = 2;
        this.ctx.stroke();
    }

    // Frequency bars visualization
    drawBars() {
        this.ctx.fillStyle = 'rgba(54, 66, 98, 0.2)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.analyser.getByteFrequencyData(this.dataArray);

        const barWidth = (this.canvas.width / this.bufferLength) * 2.5;
        let barHeight;
        let x = 0;

        for (let i = 0; i < this.bufferLength; i++) {
            barHeight = this.dataArray[i] * 2;
            
            const gradient = this.ctx.createLinearGradient(
                0, this.canvas.height, 0, this.canvas.height - barHeight
            );
            gradient.addColorStop(0, 'rgb(255, 255, 255)');
            gradient.addColorStop(1, 'rgb(54, 66, 98)');
            
            this.ctx.fillStyle = gradient;
            this.ctx.fillRect(
                x, this.canvas.height - barHeight, 
                barWidth, barHeight
            );

            x += barWidth + 1;
        }
    }

    // Start visualization
    start(visualizationType = 'waveform') {
        const draw = () => {
            requestAnimationFrame(draw);
            
            switch(visualizationType) {
                case 'waveform':
                    this.drawWaveform();
                    break;
                case 'circular':
                    this.drawCircular();
                    break;
                case 'bars':
                    this.drawBars();
                    break;
            }
        };

        draw();
    }
}

// Usage example:
/*
// Create visualizers for each canvas
const visualizers = ['visualizer1', 'visualizer2', 'visualizer3'].map(id => {
    const vis = new AudioVisualizer(id);
    return vis;
});

// When you have audio input (e.g., from getUserMedia):
navigator.mediaDevices.getUserMedia({ audio: true })
    .then(stream => {
        visualizers.forEach((vis, index) => {
            vis.setupAudio(stream);
            // Use different visualization types for each
            vis.start(['waveform', 'circular', 'bars'][index]);
        });
    })
    .catch(err => console.error('Error accessing audio:', err));
*/
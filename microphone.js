class Microphone {
    constructor(fftSize){
        this.initialized = false;
        navigator.mediaDevices.getUserMedia({audio:true})
        .then(function(stream){
            this.audioContext = new AudioContext();
            this.microphone = this.audioContext.createMediaStreamSource(stream);
            this.analyzer = this.audioContext.createAnalyser();
            this.analyzer.fftSize = fftSize; // values are powers of two in the range (2^5...2^15) (32...32768)
            const bufferLength = this.analyzer.frequencyBinCount;
            this.dataArray = new Uint8Array(bufferLength);
            this.microphone.connect(this.analyzer);
            this.initialized = true;
        }.bind(this)).catch(function(err){
            alert(err);
        });
    }
    getSamples(){
        this.analyzer.getByteTimeDomainData(this.dataArray);
        let normSamples = [...this.dataArray].map(e => e/128 - 1); // normalize (-1 < x < +1)
        return normSamples;
    }
    getVolume(){
        this.analyzer.getByteTimeDomainData(this.dataArray);
        let normSamples = [...this.dataArray].map(e => e/128 - 1); // normalize (-1 < x < +1)
        let sum = 0;
        for (let i = 0; i < normSamples.length; i++){ // RMS not average bc neg.values exist
            sum += normSamples[i] * normSamples[i];
        }
        let volume = Math.sqrt(sum / normSamples.length);
        return volume;
    }
}
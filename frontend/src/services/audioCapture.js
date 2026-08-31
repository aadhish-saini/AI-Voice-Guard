class AudioCapture {
    constructor() {
        this.audioContext = null;
        this.mediaStream = null;
        this.source = null;
        this.processor = null;

        this.isCapturing = false;

        this.inputSampleRate = 0;
        this.targetSampleRate = 16000;

        this.onAudioData = null;
        this.onAudioLevel = null;
        this.onError = null;
    }

    async start() {
        if (this.isCapturing) {
            return;
        }

        try {
            this.mediaStream = await navigator.mediaDevices.getUserMedia({
                audio: {
                    channelCount: 1,
                    echoCancellation: true,
                    noiseSuppression: true,
                    autoGainControl: true,
                },
                video: false,
            });

            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.inputSampleRate = this.audioContext.sampleRate;

            this.source = this.audioContext.createMediaStreamSource(this.mediaStream);
            this.processor = this.audioContext.createScriptProcessor(4096, 1, 1);

            this.processor.onaudioprocess = (event) => {
                if (!this.isCapturing) {
                    return;
                }

                const input = event.inputBuffer.getChannelData(0);
                const audio = new Float32Array(input);

                // Calculate RMS audio level for waveform / meter
                let sumSquare = 0;
                for (let i = 0; i < audio.length; i++) {
                    sumSquare += audio[i] * audio[i];
                }
                const rms = Math.sqrt(sumSquare / audio.length);
                const normalizedLevel = Math.min(100, Math.round(rms * 250)); // Scale to 0-100%

                if (this.onAudioLevel) {
                    this.onAudioLevel(normalizedLevel);
                }

                // Resample to target rate (16000 Hz)
                const resampled = this.resample(
                    audio,
                    this.inputSampleRate,
                    this.targetSampleRate
                );

                if (resampled.length > 0 && this.onAudioData) {
                    this.onAudioData(resampled.buffer);
                }
            };

            this.source.connect(this.processor);
            this.processor.connect(this.audioContext.destination);

            this.isCapturing = true;
        } catch (error) {
            this.handleError(error);
            throw error;
        }
    }

    stop() {
        this.isCapturing = false;

        if (this.processor) {
            try {
                this.processor.disconnect();
            } catch {}
            this.processor = null;
        }

        if (this.source) {
            try {
                this.source.disconnect();
            } catch {}
            this.source = null;
        }

        if (this.mediaStream) {
            try {
                this.mediaStream.getTracks().forEach((track) => track.stop());
            } catch {}
            this.mediaStream = null;
        }

        if (this.audioContext && this.audioContext.state !== "closed") {
            try {
                this.audioContext.close();
            } catch {}
            this.audioContext = null;
        }

        this.inputSampleRate = 0;
    }

    resample(audio, inputSampleRate, outputSampleRate) {
        if (!audio || audio.length === 0) {
            return new Float32Array(0);
        }

        if (inputSampleRate === outputSampleRate) {
            return new Float32Array(audio);
        }

        const ratio = inputSampleRate / outputSampleRate;
        const outputLength = Math.floor(audio.length / ratio);

        if (outputLength <= 0) {
            return new Float32Array(0);
        }

        const output = new Float32Array(outputLength);

        for (let i = 0; i < outputLength; i++) {
            const position = i * ratio;
            const left = Math.floor(position);
            const right = Math.min(left + 1, audio.length - 1);
            const weight = position - left;

            output[i] = audio[left] * (1 - weight) + audio[right] * weight;
        }

        return output;
    }

    setAudioCallback(callback) {
        this.onAudioData = callback;
    }

    setAudioLevelCallback(callback) {
        this.onAudioLevel = callback;
    }

    setErrorCallback(callback) {
        this.onError = callback;
    }

    handleError(error) {
        console.error("Audio capture error:", error);
        if (this.onError) {
            this.onError(error);
        }
    }

    getSampleRate() {
        return this.inputSampleRate;
    }

    getTargetSampleRate() {
        return this.targetSampleRate;
    }

    getIsCapturing() {
        return this.isCapturing;
    }
}

export default AudioCapture;
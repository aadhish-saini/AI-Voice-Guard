import { useCallback, useEffect, useRef, useState } from "react";
import AudioCapture from "../services/audioCapture";


function useAudioCapture() {
    const audioCaptureRef = useRef(null);

    const [isCapturing, setIsCapturing] = useState(false);
    const [sampleRate, setSampleRate] = useState(0);
    const [audioLevel, setAudioLevel] = useState(0);
    const [error, setError] = useState(null);

    useEffect(() => {
        const audioCapture = new AudioCapture();

        audioCapture.setErrorCallback((captureError) => {
            console.error("Audio capture error:", captureError);

            setError(
                captureError instanceof Error
                    ? captureError.message
                    : String(captureError)
            );

            setIsCapturing(false);
            setAudioLevel(0);
        });

        audioCapture.setAudioLevelCallback((level) => {
            setAudioLevel(level);
        });

        audioCaptureRef.current = audioCapture;

        return () => {
            audioCapture.stop();
            audioCaptureRef.current = null;
        };
    }, []);

    const startCapture = useCallback(
        async (onAudioData) => {
            const audioCapture = audioCaptureRef.current;

            if (!audioCapture) {
                throw new Error("Audio capture is not initialized.");
            }

            if (typeof onAudioData !== "function") {
                throw new TypeError("onAudioData must be a function.");
            }

            setError(null);
            audioCapture.setAudioCallback(onAudioData);

            await audioCapture.start();

            setSampleRate(audioCapture.getSampleRate());
            setIsCapturing(true);
        },
        []
    );

    const stopCapture = useCallback(() => {
        const audioCapture = audioCaptureRef.current;

        if (!audioCapture) {
            return;
        }

        audioCapture.stop();
        setIsCapturing(false);
        setSampleRate(0);
        setAudioLevel(0);
    }, []);

    const clearError = useCallback(() => {
        setError(null);
    }, []);

    return {
        startCapture,
        stopCapture,
        clearError,

        isCapturing,
        sampleRate,
        audioLevel,
        targetSampleRate: 16000,

        error,
    };
}

export default useAudioCapture;
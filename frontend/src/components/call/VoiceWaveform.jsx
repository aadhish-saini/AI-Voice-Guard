import { useEffect, useRef } from "react";


function VoiceWaveform({
    active = false,
    audioLevel = 0,
    bars = 32,
    variant = "default",
}) {
    const animationFrameRef =
        useRef(null);

    const barsRef = useRef([]);


    useEffect(() => {
        if (!active) {
            barsRef.current.forEach(
                (bar) => {
                    if (bar) {
                        bar.style.transform =
                            "scaleY(0.18)";
                    }
                }
            );

            return undefined;
        }


        const animate = () => {
            const level = Math.min(
                1,
                Math.max(
                    0,
                    Number(audioLevel) || 0
                )
            );


            barsRef.current.forEach(
                (bar, index) => {
                    if (!bar) {
                        return;
                    }


                    const position =
                        index / bars;

                    const wave =
                        Math.sin(
                            position *
                                Math.PI *
                                4
                        );


                    const variation =
                        Math.abs(wave) *
                        level;


                    const height =
                        0.18 +
                        variation *
                            0.82;


                    bar.style.transform =
                        `scaleY(${height})`;
                }
            );


            animationFrameRef.current =
                requestAnimationFrame(
                    animate
                );
        };


        animationFrameRef.current =
            requestAnimationFrame(
                animate
            );


        return () => {
            if (
                animationFrameRef.current
            ) {
                cancelAnimationFrame(
                    animationFrameRef.current
                );
            }
        };
    }, [
        active,
        audioLevel,
        bars,
    ]);


    return (
        <div
            className={
                `voice-waveform voice-waveform-${variant} ${
                    active
                        ? "voice-waveform-active"
                        : "voice-waveform-inactive"
                }`
            }
            aria-label={
                active
                    ? "Live voice waveform"
                    : "Voice waveform inactive"
            }
        >
            {Array.from(
                { length: bars },
                (_, index) => (
                    <span
                        key={index}
                        ref={(element) => {
                            barsRef.current[
                                index
                            ] = element;
                        }}
                        className="voice-waveform-bar"
                    />
                )
            )}
        </div>
    );
}


export default VoiceWaveform;
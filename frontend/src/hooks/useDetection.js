import { useCallback, useEffect, useRef, useState } from "react";


const INITIAL_STATE = {
    aiProbability: 0,
    humanProbability: 0,
    riskLevel: "LOW",
    verdict: "NO ANALYSIS YET",
    chunksAnalyzed: 0,
    maxAiProbability: 0,
    isAnalyzing: false,
    latestResult: null,
};


function clampProbability(value) {
    const number = Number(value);

    if (!Number.isFinite(number)) {
        return 0;
    }

    return Math.min(
        100,
        Math.max(0, number)
    );
}


function normalizeProbability(value) {
    const number = Number(value);

    if (!Number.isFinite(number)) {
        return 0;
    }

    /*
     * The backend may return probabilities either as:
     *
     * 0.87
     *
     * or:
     *
     * 87
     *
     * Normalize both formats to percentages.
     */

    if (number >= 0 && number <= 1) {
        return number * 100;
    }

    return clampProbability(number);
}


function normalizeResult(data) {
    if (!data) {
        return null;
    }

    /*
     * Support several possible backend field names.
     */

    const aiValue =
        data.ai_probability ??
        data.aiProbability ??
        data.latest_ai_probability ??
        data.ai_prob ??
        0;

    const humanValue =
        data.human_probability ??
        data.humanProbability ??
        data.latest_human_probability ??
        data.human_prob ??
        0;

    const aiProbability =
        normalizeProbability(aiValue);

    const humanProbability =
        normalizeProbability(humanValue);

    const riskLevel =
        String(
            data.risk_level ??
            data.riskLevel ??
            "LOW"
        ).toUpperCase();

    const verdict =
        data.verdict ??
        "NO ANALYSIS YET";

    const chunksAnalyzed =
        Number(
            data.chunks_analyzed ??
            data.chunksAnalyzed ??
            0
        );

    const maxAiProbability =
        normalizeProbability(
            data.max_ai_probability ??
            data.maxAiProbability ??
            aiProbability
        );

    return {
        aiProbability,
        humanProbability,
        riskLevel,
        verdict,
        chunksAnalyzed:
            Number.isFinite(chunksAnalyzed)
                ? chunksAnalyzed
                : 0,
        maxAiProbability,
        raw: data,
    };
}


function useDetection() {
    const [detection, setDetection] =
        useState(INITIAL_STATE);

    const [error, setError] =
        useState(null);

    const [status, setStatus] =
        useState("idle");

    const mountedRef =
        useRef(true);


    useEffect(() => {
        mountedRef.current = true;

        return () => {
            mountedRef.current = false;
        };
    }, []);


    const handleMessage = useCallback(
        (message) => {
            if (!message) {
                return;
            }

            if (
                message.type === "connection"
            ) {
                setStatus("connected");
                setError(null);
                return;
            }

            if (
                message.type === "error"
            ) {
                setStatus("error");

                setError(
                    message.message ??
                    "An unknown detection error occurred."
                );

                return;
            }

            if (
                message.type === "stream_ended"
            ) {
                setStatus("ended");

                setDetection(
                    (previous) => ({
                        ...previous,
                        isAnalyzing: false,
                    })
                );

                return;
            }

            if (
                message.type === "stats"
            ) {
                return;
            }

            /*
             * The detector result can either be directly
             * inside the WebSocket message or inside
             * message.data.
             */

            const resultData =
                message.data ??
                message.result ??
                message;

            const normalized =
                normalizeResult(resultData);

            if (!normalized) {
                return;
            }

            if (
                normalized.verdict ===
                    "NO ANALYSIS YET" &&
                normalized.chunksAnalyzed === 0
            ) {
                return;
            }

            if (!mountedRef.current) {
                return;
            }

            setDetection(
                (previous) => ({
                    ...normalized,

                    isAnalyzing: true,

                    maxAiProbability:
                        Math.max(
                            previous.maxAiProbability,
                            normalized.maxAiProbability
                        ),

                    latestResult:
                        normalized.raw,
                })
            );

            setStatus("analyzing");
            setError(null);
        },
        []
    );


    const startAnalysis = useCallback(() => {
        setStatus("analyzing");

        setDetection(
            (previous) => ({
                ...previous,
                isAnalyzing: true,
            })
        );

        setError(null);
    }, []);


    const stopAnalysis = useCallback(() => {
        setStatus("ended");

        setDetection(
            (previous) => ({
                ...previous,
                isAnalyzing: false,
            })
        );
    }, []);


    const resetDetection = useCallback(() => {
        setDetection(INITIAL_STATE);
        setError(null);
        setStatus("idle");
    }, []);


    const getRiskColor = useCallback(() => {
        switch (
            detection.riskLevel.toUpperCase()
        ) {
            case "HIGH":
                return "danger";

            case "MEDIUM":
                return "warning";

            case "LOW":
                return "success";

            default:
                return "neutral";
        }
    }, [detection.riskLevel]);


    const isSuspicious =
        detection.aiProbability >= 70 ||
        detection.riskLevel.toUpperCase() ===
            "HIGH";


    const isLikelyAI =
        detection.aiProbability >= 50;


    return {
        detection,

        aiProbability:
            detection.aiProbability,

        humanProbability:
            detection.humanProbability,

        riskLevel:
            detection.riskLevel,

        verdict:
            detection.verdict,

        chunksAnalyzed:
            detection.chunksAnalyzed,

        maxAiProbability:
            detection.maxAiProbability,

        latestResult:
            detection.latestResult,

        isAnalyzing:
            detection.isAnalyzing,

        isSuspicious,
        isLikelyAI,

        status,
        error,

        handleMessage,
        startAnalysis,
        stopAnalysis,
        resetDetection,
        getRiskColor,
    };
}


export default useDetection;
/**
 * Formats seconds into mm:ss or hh:mm:ss
 */
export function formatDuration(totalSeconds) {
    const seconds = Math.max(0, Math.floor(Number(totalSeconds) || 0));
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const remainingSeconds = seconds % 60;

    if (hours > 0) {
        return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
    }

    return `${String(minutes).padStart(2, "0")}:${String(remainingSeconds).padStart(2, "0")}`;
}

/**
 * Formats ISO timestamp to human-friendly local string
 */
export function formatTimestamp(isoString) {
    if (!isoString) return "Just now";
    try {
        const date = new Date(isoString);
        if (isNaN(date.getTime())) return "Unknown time";
        return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    } catch {
        return "Unknown time";
    }
}

/**
 * Formats ISO date to readable date string
 */
export function formatDate(isoString) {
    if (!isoString) return "Today";
    try {
        const date = new Date(isoString);
        if (isNaN(date.getTime())) return "Unknown date";
        return date.toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" });
    } catch {
        return "Unknown date";
    }
}

/**
 * Normalizes and formats percentage
 */
export function formatPercentage(value, decimals = 1) {
    const number = Number(value);
    if (!Number.isFinite(number)) return "0.0%";
    const pct = number <= 1 && number >= 0 ? number * 100 : number;
    return `${Math.min(100, Math.max(0, pct)).toFixed(decimals)}%`;
}

/**
 * Returns color category based on risk level
 */
export function getRiskColor(riskLevel = "LOW") {
    switch (String(riskLevel).toUpperCase()) {
        case "HIGH":
            return "danger";
        case "MEDIUM":
            return "warning";
        case "LOW":
        default:
            return "success";
    }
}

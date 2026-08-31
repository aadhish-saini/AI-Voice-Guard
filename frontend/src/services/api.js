const API_BASE_URL =
    import.meta.env?.VITE_API_BASE_URL || "http://localhost:8000";


class ApiError extends Error {
    constructor(message, status = null, data = null) {
        super(message);

        this.name = "ApiError";
        this.status = status;
        this.data = data;
    }
}


async function request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;

    const config = {
        ...options,
        headers: {
            "Content-Type": "application/json",
            ...(options.headers || {}),
        },
    };

    try {
        const response = await fetch(url, config);

        let data = null;
        const contentType = response.headers.get("content-type");

        if (contentType && contentType.includes("application/json")) {
            data = await response.json();
        } else {
            const text = await response.text();
            data = text || null;
        }

        if (!response.ok) {
            const message =
                data?.detail ||
                data?.message ||
                `Request failed with status ${response.status}.`;

            throw new ApiError(message, response.status, data);
        }

        return data;
    } catch (error) {
        if (error instanceof ApiError) {
            throw error;
        }

        throw new ApiError(
            "Unable to connect to the AI Voice Guard backend. Please ensure the backend is running.",
            null,
            error
        );
    }
}


async function createCall(callerId, receiverId) {
    if (!callerId || !receiverId) {
        throw new Error("callerId and receiverId are required.");
    }

    return request("/api/calls", {
        method: "POST",
        body: JSON.stringify({
            caller_id: callerId,
            receiver_id: receiverId,
        }),
    });
}


async function getCall(callId) {
    if (!callId) {
        throw new Error("callId is required.");
    }

    return request(`/api/calls/${encodeURIComponent(callId)}`);
}


async function getActiveCalls() {
    return request("/api/calls");
}


async function getCallHistory() {
    return request("/api/calls/history");
}


async function getCallStats() {
    return request("/api/calls/stats");
}


async function acceptCall(callId) {
    if (!callId) {
        throw new Error("callId is required.");
    }

    return request(`/api/calls/${encodeURIComponent(callId)}/accept`, {
        method: "POST",
    });
}


async function connectCall(callId) {
    if (!callId) {
        throw new Error("callId is required.");
    }

    return request(`/api/calls/${encodeURIComponent(callId)}/connect`, {
        method: "POST",
    });
}


async function startCall(callId) {
    if (!callId) {
        throw new Error("callId is required.");
    }

    return request(`/api/calls/${encodeURIComponent(callId)}/start`, {
        method: "POST",
    });
}


async function endCall(callId) {
    if (!callId) {
        throw new Error("callId is required.");
    }

    return request(`/api/calls/${encodeURIComponent(callId)}/end`, {
        method: "POST",
    });
}


async function failCall(callId) {
    if (!callId) {
        throw new Error("callId is required.");
    }

    return request(`/api/calls/${encodeURIComponent(callId)}/fail`, {
        method: "POST",
    });
}


async function checkHealth() {
    return request("/health");
}


const api = {
    createCall,
    getCall,
    getActiveCalls,
    getCallHistory,
    getCallStats,
    acceptCall,
    connectCall,
    startCall,
    endCall,
    failCall,
    checkHealth,
};


export {
    ApiError,
    createCall,
    getCall,
    getActiveCalls,
    getCallHistory,
    getCallStats,
    acceptCall,
    connectCall,
    startCall,
    endCall,
    failCall,
    checkHealth,
};

export default api;
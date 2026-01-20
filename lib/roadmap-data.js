export async function generateRoadmap(role, level, timeline) {
    try {
        // Use the Python Backend (proxied via /api/python)
        const response = await fetch("/api/python/api/roadmap", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ role, level, timeline }),
        });

        if (!response.ok) {
            throw new Error("Failed to generate roadmap");
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error("Generation Error:", error);
        throw error;
    }
}

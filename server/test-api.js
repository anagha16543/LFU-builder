
import fetch from 'node-fetch';

const testBackend = async () => {
    console.log("Testing Backend Connection...");
    try {
        const response = await fetch('http://localhost:3000/api/generate-lfa', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                prompt: "Generate a complete Logical Framework Approach (LFA) for a test project."
            })
        });

        if (response.ok) {
            const data = await response.json();
            console.log("✅ Success! API responded.");
            console.log("Length of response:", data.feedback.length);
        } else {
            console.error("❌ Failed:", response.status, response.statusText);
            const text = await response.text();
            console.error("Response:", text);
        }
    } catch (err) {
        console.error("❌ Connection Error:", err.message);
    }
};

testBackend();

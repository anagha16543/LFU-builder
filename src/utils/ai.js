const MOCK_DELAY = 1500;

/**
 * Check if the backend server is reachable
 */
const checkServerHealth = async () => {
    try {
        const response = await fetch('http://localhost:3000/api/health', {
            method: 'GET',
            signal: AbortSignal.timeout(2000) // 2 second timeout
        });
        return response.ok;
    } catch (error) {
        return false;
    }
};

/**
 * Get mock LFA data (only used as last resort)
 */
const getMockLFAData = () => {
    return JSON.stringify({
        interventionName: "Read & Rise Initiative (Mock)",
        logic: {
            impact: "Long-term improvement in socio-economic status of rural families through enhanced literacy and education.",
            outcome: "30% increase in student reading proficiency and 100% of teachers applying modern literacy methods in District X.",
            outputs: [
                "20 Schools equipped with mini-libraries",
                "50 Teachers trained in phonics-based instruction",
                "20 Community reading camps established"
            ],
            activities: [
                "Procure and distribute age-appropriate reading materials",
                "Conduct 5-day intensive teacher training workshops",
                "Recruit and train community volunteers",
                "Launch weekend reading camps"
            ],
            inputs: [
                "$50,000 Funding",
                "3 Master Trainers",
                "2000 Books",
                "20 Community Volunteers"
            ]
        },
        indicators: {
            outcomeIndicators: [
                "% of Grade 5 students scoring 'Proficient' in standardized reading tests (Baseline: 40%, Target: 70%)",
                "% of teachers observed using active learning techniques during spot checks"
            ],
            outputIndicators: [
                "Number of books distributed per school (Target: 200)",
                "Number of teachers certified",
                "Average student attendance at reading camps"
            ]
        },
        verification: [
            "Annual District Literacy Assessment Reports",
            "Teacher Classroom Observation Logs",
            "Library Inventory Records",
            "Camp Attendance Registers"
        ],
        assumptions: [
            { level: "Output to Outcome (Link)", text: "Teachers willing to adopt new methods and parents support reading at home." },
            { level: "Outcome to Impact (Link)", text: "Improved literacy translates to better secondary school completion and employability." }
        ],
        risks: [
            { risk: "Teacher turnover", mitigation: "Train 2 teachers per school to ensure redundancy." },
            { risk: "Low community participation", mitigation: "Engage local leaders early to champion the cause." }
        ],
        timeline: "12 Months",
        budget: "$75,000 USD",
        warnings: ["⚠️ This is MOCK DATA - Backend API is not available. Please start the server to get real AI-generated content."],
        clarityScore: 75,
        summary: "Draft LFA generated in mock mode due to backend issues. Use for structure, then refine details manually."
    });
};

export const callClaudeAPI = async (prompt, context = '') => {
    // Determine which endpoint to use based on the request type
    const isGeneration = prompt.includes('Generate a complete Logical Framework Approach') || prompt.includes('LFA');
    const ENDPOINT = isGeneration ? '/api/generate-lfa' : '/api/ai-feedback';
    const BACKEND_URL = `http://localhost:3000${ENDPOINT}`;

    console.log(`🔄 Attempting API call to: ${BACKEND_URL}`);
    console.log(`📝 Prompt type: ${isGeneration ? 'LFA Generation' : 'AI Feedback'}`);

    try {
        // Make the API call with a timeout
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 30000); // 30 second timeout

        const response = await fetch(BACKEND_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                prompt,
                context
            }),
            signal: controller.signal
        });

        clearTimeout(timeoutId);

        // Check if response is ok
        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            const errorMessage = errorData.error || `API request failed: ${response.status} ${response.statusText}`;
            console.error(`❌ API Error (${response.status}):`, errorMessage);
            
            // Only use mock data if it's a server error (500) or if explicitly told to
            // For client errors (400, 401, etc.), throw the error so the UI can handle it
            if (response.status >= 500) {
                throw new Error(`Server error: ${errorMessage}`);
            } else {
                throw new Error(errorMessage);
            }
        }

        // Parse the response
        const data = await response.json();
        
        console.log('📦 Raw API response:', data);
        
        // Handle different response formats
        let result;
        if (data.feedback) {
            result = data.feedback;
        } else if (data.response) {
            result = data.response;
        } else if (data.text) {
            result = data.text;
        } else if (typeof data === 'string') {
            result = data;
        } else {
            // If it's already an object, stringify it (for JSON responses)
            result = JSON.stringify(data);
        }

        console.log('✅ API call successful! Response length:', result?.length || 0);
        console.log('📝 Response preview:', result?.substring(0, 200) || 'Empty');
        
        return result;

    } catch (error) {
        // Check if it's a network error (server not running)
        const isNetworkError = 
            error.name === 'AbortError' || 
            error.message.includes('Failed to fetch') ||
            error.message.includes('NetworkError') ||
            error.message.includes('ERR_CONNECTION_REFUSED') ||
            error.message.includes('ERR_INTERNET_DISCONNECTED');

        if (isNetworkError) {
            console.error('❌ Network Error - Server may not be running:', error.message);
            console.warn('⚠️  Make sure the backend server is running on http://localhost:3000');
        } else {
            console.error('❌ API Error:', error.message);
        }

        // Only use mock data as a LAST RESORT for network errors
        // For other errors (API key issues, etc.), throw them so the UI can show proper error messages
        if (isNetworkError) {
            const isGenerationFail = prompt.includes('Generate a complete Logical Framework Approach') || prompt.includes('LFA');

            if (isGenerationFail) {
                console.warn('⚠️  Backend server is not reachable. Using mock LFA data as fallback.');
                console.warn('💡 To get real AI-generated content, please start the backend server.');
                await new Promise(resolve => setTimeout(resolve, MOCK_DELAY));
                return getMockLFAData();
            }

            // For non-generation prompts, provide a helpful error message
            console.warn('⚠️  Backend server is not reachable. Cannot provide AI feedback.');
            throw new Error(`Cannot connect to backend server. Please ensure the server is running on http://localhost:3000\n\nError: ${error.message}`);
        } else {
            // For other errors (API key issues, validation errors, etc.), throw them
            throw error;
        }
    }
};

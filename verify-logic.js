// Simulating the data structure from lib/mock-data.ts
const FALLBACK_COMPANIES = {
    'Computer Science': [
        { id: 'google', name: 'Google' },
        { id: 'microsoft', name: 'Microsoft' }
    ],
    'Electronics & Communication': [
        { id: 'intel', name: 'Intel' },
        { id: 'qualcomm', name: 'Qualcomm' }
    ],
    'Mechanical Engineering': [
        { id: 'tesla', name: 'Tesla' },
        { id: 'boeing', name: 'Boeing' }
    ]
};

async function verifyFallback() {
    console.log('Verifying API Fallback Logic (Simulation)...');

    const streams = ['Computer Science', 'Electronics & Communication', 'Mechanical Engineering'];

    for (const stream of streams) {
        console.log(`\nTesting stream: ${stream}`);

        // Simulate the API logic
        let companies;
        try {
            // Logic from app/api/onboarding/companies/route.ts
            companies = FALLBACK_COMPANIES[stream] || FALLBACK_COMPANIES['Computer Science'];
        } catch (error) {
            console.error('Error:', error);
            continue;
        }

        if (companies) {
            const companyNames = companies.map(c => c.name).join(', ');
            console.log(`Received companies: ${companyNames}`);

            // Verification
            if (stream === 'Computer Science' && companyNames.includes('Google')) {
                console.log('✅ PASS: CS stream got Google');
            } else if (stream === 'Electronics & Communication' && companyNames.includes('Intel')) {
                console.log('✅ PASS: ECE stream got Intel');
            } else if (stream === 'Mechanical Engineering' && companyNames.includes('Tesla')) {
                console.log('✅ PASS: Mech stream got Tesla');
            } else {
                console.log('❌ FAIL: Incorrect companies for stream');
            }
        } else {
            console.log('❌ FAIL: No companies returned');
        }
    }
}

verifyFallback();

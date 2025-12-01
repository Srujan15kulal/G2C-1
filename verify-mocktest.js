async function verifyMockTest() {
    try {
        console.log('Testing Mock Test API with Civil Engineering stream...');
        const response = await fetch('http://localhost:3000/api/mocktest', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                topic: 'Structural Analysis',
                numQuestions: 3,
                stream: 'Civil Engineering'
            })
        });

        if (!response.ok) {
            throw new Error(`API failed with status ${response.status}`);
        }

        const data = await response.json();
        console.log('Response received:', JSON.stringify(data, null, 2));

        if (data.questions && data.questions.length > 0) {
            console.log('SUCCESS: Received questions!');
            // Check if questions seem relevant (hard to do programmatically without LLM, but existence is good)
        } else {
            console.error('FAILED: No questions returned.');
        }

    } catch (error) {
        console.error('Test failed:', error.message);
    }
}

verifyMockTest();

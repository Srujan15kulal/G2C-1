async function verifyStreamFix() {
    try {
        console.log('Testing Civil Engineering stream...');
        const response = await fetch('http://localhost:3000/api/onboarding/companies', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ stream: 'Civil Engineering' })
        });

        if (!response.ok) {
            throw new Error(`API failed with status ${response.status}`);
        }

        const data = await response.json();
        console.log('Response received:', JSON.stringify(data, null, 2));

        const companies = data.companies;
        if (!companies || companies.length === 0) {
            console.error('FAILED: No companies returned.');
            return;
        }

        // Check if we got Civil Engineering companies (checking for keywords or known fallback names)
        const civilKeywords = ['construction', 'infrastructure', 'engineering', 'l&t', 'aecom'];
        const isCivil = companies.some(c =>
            civilKeywords.some(k =>
                c.name.toLowerCase().includes(k) ||
                c.description.toLowerCase().includes(k)
            )
        );

        if (isCivil) {
            console.log('SUCCESS: Received Civil Engineering related companies!');
        } else {
            console.warn('WARNING: Companies do not look like Civil Engineering. Check output.');
        }

    } catch (error) {
        console.error('Test failed:', error.message);
    }
}

verifyStreamFix();

const BASE_URL = 'http://localhost:4002';

async function testBackend() {
    try {
        console.log('1. Creating a test user...');
        const createRes = await fetch(`${BASE_URL}/users`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'Test User',
                email: `test${Date.now()}@example.com`
            })
        });

        if (!createRes.ok) throw new Error(`Create failed: ${createRes.status}`);
        const user = await createRes.json();
        console.log('   Created user:', user);

        console.log('2. Updating the user...');
        const updateRes = await fetch(`${BASE_URL}/users/${user.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                name: 'Updated User Name',
                email: user.email
            })
        });

        if (!updateRes.ok) throw new Error(`Update failed: ${updateRes.status}`);
        const updatedUser = await updateRes.json();
        console.log('   Update response:', updatedUser);

        if (updatedUser.name === 'Updated User Name') {
            console.log('   SUCCESS: Name updated correctly.');
        } else {
            console.error('   FAILURE: Name did not update.');
        }

        console.log('3. Deleting the user...');
        const deleteRes = await fetch(`${BASE_URL}/users/${user.id}`, { method: 'DELETE' });
        if (!deleteRes.ok) throw new Error(`Delete failed: ${deleteRes.status}`);
        console.log('   Deleted user.');

    } catch (error) {
        console.error('Test Failed:', error.message);
    }
}

testBackend();

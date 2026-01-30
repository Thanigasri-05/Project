const axios = require('axios');

const testRegister = async () => {
    try {
        console.log('Testing registration...');
        const res = await axios.post('http://127.0.0.1:5000/api/auth/register', {
            name: 'Test User',
            email: 'testuser' + Math.random() + '@example.com',
            password: 'password123'
        });
        console.log('Registration Success:', res.status, res.data);
    } catch (error) {
        if (error.response) {
            console.error('Registration Failed:', error.response.status, error.response.data);
        } else {
            console.error('Registration Error:', error.message);
        }
    }
};

const testLogin = async () => {
    try {
        console.log('Testing login...');
        const res = await axios.post('http://127.0.0.1:5000/api/auth/login', {
            email: 'admin@example.com',
            password: 'password123'
        });
        console.log('Login Success:', res.status);
    } catch (error) {
        if (error.response) {
            console.error('Login Failed:', error.response.status, error.response.data);
        } else {
            console.error('Login Error:', error.message);
        }
    }
};

const runTests = async () => {
    await testRegister();
    await testLogin();
};

runTests();

const axios = require('axios');

async function test() {
    try {
        console.log('Testing GET /api/timetable/Grade 10 ...');
        const res = await axios.get('http://localhost:5000/api/timetable/Grade%2010');
        console.log('Status:', res.status);
        console.log('Data:', res.data);
    } catch (err) {
        if (err.response) {
            console.log(`Error Status: ${err.response.status}`);
            console.log('Error Data:', err.response.data);
        } else {
            console.error('Error Message:', err.message);
        }
    }
}

test();

const axios = require('axios');

const ACCESS_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJzaGl2aWthLm1pdHRhbEBzLmFtaXR5LmVkdSIsImV4cCI6MTc1NDM3MzQ4MiwiaWF0IjoxNzU0MzcyNTgyLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiNWI5MTNjNTctOGZlMi00NDc4LWIyMTYtYjgzNGMxNzM4MDQ4IiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoic2hpdmlrYSBtaXR0YWwiLCJzdWIiOiIxYzkyNGQ5OS1mZWQ5LTRlYzMtOGY4NC1lNmVmOTYwMWNmMzkifSwiZW1haWwiOiJzaGl2aWthLm1pdHRhbEBzLmFtaXR5LmVkdSIsIm5hbWUiOiJzaGl2aWthIG1pdHRhbCIsInJvbGxObyI6ImEyMzA1MjIyMzg4IiwiYWNjZXNzQ29kZSI6IkZ6UkdqWSIsImNsaWVudElEIjoiMWM5MjRkOTktZmVkOS00ZWMzLThmODQtZTZlZjk2MDFjZjM5IiwiY2xpZW50U2VjcmV0IjoiZVh0ekpGcnh5ZllmTlVyciJ9._YkR8ph2xXlf-338ZD_UEQX16hESyK0Aoa5Hpoe4_8";

async function log(stack, level, packageName, message) {
    const body = {
        stack: stack.toLowerCase(),
        level: level.toLowerCase(),
        package: packageName.toLowerCase(),
        message
    };

    try {
        const response = await axios.post(
            'http://20.244.56.144/evaluation-service/logs',
            body,
            {
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${ACCESS_TOKEN}`
                }
            }
        );
        return response.data;
    } catch (err) {
        return { error: err.message, details: err.response && err.response.data };
    }
}

module.exports = log;

const axios = require('axios');
async function test() {
    try {
        const res = await axios.post('http://localhost:5001/api/resumes/6a76b4e350ee93da68d4db63/skills/extract', {}, {
            headers: {
                Authorization: "Bearer undefined" // Wait, I need a valid token. Or I can mock the controller to see the log!
            }
        });
        console.log(res.data);
    } catch(err) {
        console.error(err.response ? err.response.data : err.message);
    }
}
test();

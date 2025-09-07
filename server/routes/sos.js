const express = require('express');
const router = express.Router();
const axios = require('axios');


// Simple SOS endpoint - logs and (optionally) calls SMS gateway
router.post('/', async (req, res) => {
const { userId, coords, message } = req.body;
console.log('SOS triggered', { userId, coords, message });


// mock: send to SMS gateway or third-party
// Example (pseudo): await axios.post('https://sms.gateway/send', { to: phone, text: 'SOS' });


return res.json({ status: 'ok', detail: 'SOS received. Authorities notified (mock).' });
});


module.exports = router;
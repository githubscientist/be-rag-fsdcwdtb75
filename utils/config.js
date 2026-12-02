require('dotenv').config();

const HOSTNAME = process.env.HOSTNAME || '127.0.0.1';
const PORT = process.env.PORT || 3001;
const MONGODB_URI = process.env.MONGODB_URI;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

module.exports = {
    HOSTNAME,
    PORT,
    MONGODB_URI,
    GEMINI_API_KEY
};
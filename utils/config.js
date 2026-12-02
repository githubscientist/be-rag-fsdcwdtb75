require('dotenv').config();

const HOSTNAME = process.env.HOSTNAME || '127.0.0.1';
const PORT = process.env.PORT || 3001;

module.exports = {
    HOSTNAME,
    PORT
};
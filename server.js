// import the express app
const app = require('./app');
const { PORT, HOSTNAME } = require('./utils/config');

// start the server
app
    .listen(PORT, HOSTNAME, () => {
        console.log(`Server is running on http://${HOSTNAME}:${PORT}`);
    })
// import the express app
const app = require('./app');
const { PORT, HOSTNAME, MONGODB_URI } = require('./utils/config');
const mongoose = require('mongoose');

// connect to the database
mongoose
    .connect(MONGODB_URI)
    .then(() => {
        console.log('Connected to the database');

        // start the server
        app
            .listen(PORT, HOSTNAME, () => {
                console.log(`Server is running on http://${HOSTNAME}:${PORT}`);
            })
    })
    .catch((error) => {
        console.error('Error connecting to the database:', error);
    })
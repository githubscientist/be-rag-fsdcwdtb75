const mongoose = require('mongoose');

const docSchema = new mongoose.Schema({
    text: {
        type: String,
        required: true,
        trim: true
    },
    embedding: {
        type: [Number],
        required: true,
        default: []
    }
});

module.exports = mongoose.model('Doc', docSchema, 'docs');
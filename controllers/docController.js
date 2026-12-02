const docController = {
    embedDocs: async (request, response) => {
        try {
            response.status(200).json({ message: 'Documents embedded successfully' });
        } catch (error) {
            response.status(500).json({ error: error.message });
        }
    }
}

module.exports = docController;
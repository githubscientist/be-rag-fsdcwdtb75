const Doc = require('../models/doc');
const { GoogleGenAI } = require("@google/genai");
const { GEMINI_API_KEY } = require("../utils/config");

const ai = new GoogleGenAI({
    apiKey: GEMINI_API_KEY
});

const getEmbedding = async (text) => {
    const response = await ai.models.embedContent({
        model: 'gemini-embedding-2',
        contents: text,
    });

    return response.embeddings[0].values;
}

const seedDocuments = async (documents) => {
    const docsToInsert = [];

    for (const text of documents) {
        const embedding = await getEmbedding(text);

        docsToInsert.push({
            text,
            embedding,
        });
    }

    const insertResult = await Doc.insertMany(docsToInsert);

    return insertResult;
}

const similarity = (v1, v2) => {
    let sum = 0;

    for (let i = 0; i < v1.length; i++){
        sum += v1[i] * v2[i];
    }

    return sum;
}

const docController = {
    embedDocs: async (request, response) => {
        try {
            const { documents } = request.body;

            const insertResult = await seedDocuments(documents);

            response.status(200).json({ message: 'Documents embedded successfully', data: insertResult });
        } catch (error) {
            response.status(500).json({ error: error.message });
        }
    },
    askQuestion: async (request, response) => {
        try {
            // get the query from the request body
            const { question } = request.body;

            // get the embedding for the question
            const questionEmbedding = await getEmbedding(question);

            // perform a similarity search using dot product to find the most relevant documents
            // 1. get all the documents from the database
            const docs = await Doc.find({});

            // 2. compute the similarity scores for each document
            const scores = docs.map(doc => {
                const score = similarity(questionEmbedding, doc.embedding);

                return {
                    text: doc.text,
                    score
                }
            });

            // 3. sort the documents by similarity score in descending order
            scores.sort((a, b) => b.score - a.score);

            // 4. return the top relevant document(s) as the response
            const topDocuments = scores.slice(0, 3); // return top 3 relevant documents

            // construct a prompt for the AI model using the top N documents and the query
            const context = topDocuments.map((doc, i) => {
                return `Document ${i+1}: ${doc.text}`;
            }).join('\n');

            const prompt = `You are a helpful assistant. Answer using ONLY the context below.
            Context: ${context}
            Question: ${question}`;

            // send the prompt to the AI model and get the response
            const interaction = await ai.interactions.create({
                model: "gemini-3.5-flash-lite",
                input: prompt
            });

            response.status(200).json({ question, scores, topDocuments, answer: interaction.output_text });
            
        } catch (error) {
            response.status(500).json({ error: error.message });
        }
    }
}

module.exports = docController;
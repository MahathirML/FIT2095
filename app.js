const express = require("express");
const path = require("path");
const mongoose = require('mongoose');
const admin = require("firebase-admin");
const cors = require('cors');
const { Translate } = require("@google-cloud/translate").v2;
const { TextToSpeechClient } = require('@google-cloud/text-to-speech'); // Google Text-to-Speech
const fs = require('fs');
const util = require('util');
const http = require("http");

const app = express();

// Set up HTTP server with Socket.io
const server = http.createServer(app);
const socketIo = require("socket.io");

const io = socketIo(server, {
  cors: {
    origin: "http://localhost:4200",  // Allow the Angular frontend to connect
    methods: ["GET", "POST"],         // Allow only necessary methods
    credentials: true                 // If you need to allow cookies or authentication headers
  }
});

app.use(express.json());
app.use(cors());

// Firebase setup
const serviceAccount = require("./service-account.json");
admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});
const db = admin.firestore();

// Mongoose setup
const url = "mongodb://127.0.0.1:27017/mahathirA3"; //localhost

async function connectDB(url) {
    await mongoose.connect(url);
    return ('Connected Successfully');
}

connectDB(url)
    .then(console.log)
    .catch((err) => console.log(err));

app.use(express.static(path.join(__dirname, 'dist/a3')));

// Constants and controllers
const apiController = require("./controllers/apiController");
const { API_PREFIX } = require("./models/constants");

// Driver routes
app.post(API_PREFIX + "/drivers/add", apiController.addDriver);
app.get(API_PREFIX + "/drivers", apiController.getDrivers);
app.delete(API_PREFIX + "/drivers/delete", apiController.deleteDriver);
app.put(API_PREFIX + "/drivers/update", apiController.updateDriver);

// Package routes
app.post(API_PREFIX + "/packages/add", apiController.addPackage);
app.get(API_PREFIX + "/packages", apiController.getPackages);
app.delete(API_PREFIX + "/packages/delete/:packageId", apiController.deletePackage);
app.put(API_PREFIX + "/packages/update", apiController.updatePackageDestination);

// Stats route
app.get(API_PREFIX + "/stats", apiController.getStats);

// Additional routes
app.get(API_PREFIX + '/packages/by-driver/:driverId', apiController.getPackagesByDriverId);
app.get(API_PREFIX + '/drivers/:driverId', apiController.getDriverByPackageId);

// Google Translate setup (make sure you have Google Cloud credentials)
const translate = new Translate();
const textToSpeechClient = new TextToSpeechClient(); // Google Text-to-Speech client

const {GoogleGenerativeAI} = require("@google/generative-ai")

const GEMINI_API_KEY = "AIzaSyDvZd2-5WsTiUhlhnl3OwVjLfIxRvYDqgI";

const googleAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const geminiConfig = {
  temperature: 0.9,
  topP: 1,
  topK: 1,
  maxOutputTokens: 4096,
};

const geminiModel = googleAI.getGenerativeModel({
  model: "gemini-pro",
  geminiConfig,
});

const result = await geminiModel.generateContent(`What is the capital of Australia?`);

// Serve static files (like audio files) from the public directory
app.use('/audio', express.static(path.join(__dirname, 'public/audio')));

// Socket.io connection
io.on("connection", (socket) => {
    console.log("New client connected");

    // Listening for translation requests
    socket.on("translateDescription", async (data) => {
        const { description, targetLanguage } = data;
        try {
            // Translate the description
            const [translation] = await translate.translate(description, targetLanguage);
            // Send back the translated text to the client
            socket.emit("translationResult", { translatedText: translation });
        } catch (error) {
            socket.emit("translationError", { error: "Translation failed." });
        }
    });

    // Listening for text-to-speech requests
    socket.on("convertToSpeech", async (data) => {
        const { driverLicense } = data;
        try {
            // Google Text-to-Speech request setup
            const request = {
                input: { text: driverLicense },
                voice: { languageCode: 'en-US', ssmlGender: 'NEUTRAL' },
                audioConfig: { audioEncoding: 'MP3' }
            };

            // Perform the Text-to-Speech request
            const [response] = await textToSpeechClient.synthesizeSpeech(request);

            // Save the audio file
            const filePath = `./public/audio/${driverLicense}.mp3`;
            await util.promisify(fs.writeFile)(filePath, response.audioContent, 'binary');
            console.log('Audio content written to file:', filePath);

            // Send back the MP3 file URL to the frontend
            socket.emit("textToSpeechResult", { mp3Url: `/audio/${driverLicense}.mp3` });
        } catch (error) {
            console.error('Error generating text-to-speech:', error);
            socket.emit("textToSpeechError", { error: "Failed to generate text-to-speech." });
        }
    });
    socket.on('calculateDistance', async (data) => {
      const { destination } = data;
      const origin = 'Melbourne';
  
      try {
        // Use Google Generative AI (Gemini) to calculate the distance
        const geminiModel = googleAI.getGenerativeModel({
          model: 'gemini-pro',
          geminiConfig,
        });
  
        // Generate AI response for the distance between Melbourne and the destination
        const prompt = `What is the distance between ${origin} and ${destination}?`;
        const result = await geminiModel.generateContent(prompt);
  
        // Extract the response from AI
        const aiResponse = result.content;  // Assuming the response is in the content field
        console.log(`AI Response: ${aiResponse}`);
  
        // Send the result back to the frontend
        socket.emit('distanceResult', { destination, distance: aiResponse });
      } catch (error) {
        console.error('Error generating distance:', error);
        socket.emit('distanceError', { error: 'Failed to calculate distance.' });
      }
    });
    // Handle client disconnect
    socket.on("disconnect", () => {
        console.log("Client disconnected");
    });
});

// Start the server with Socket.io
const PORT = 8080;
server.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});

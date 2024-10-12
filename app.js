const express = require("express");
const path = require("path");
const mongoose = require('mongoose');
const admin = require("firebase-admin");
const cors = require('cors');
const { Translate } = require("@google-cloud/translate").v2;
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

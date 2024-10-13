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

const session = require('express-session');

app.use(session({
  secret: 'MahathirFIT2095SecretKey',  // Use a strong secret
  resave: false,
  saveUninitialized: true
}));

// Mongoose setup
// const url = "mongodb://127.0.0.1:27017/mahathirA3"; //localhost
const url = "mongodb://10.192.0.5:27017/mahathirA2"; //VM

async function connectDB(url) {
    await mongoose.connect(url);
    return ('Connected Successfully');
}

connectDB(url)
    .then(console.log)
    .catch((err) => console.log(err));

app.use(express.static(path.join(__dirname, 'dist/a3/browser')));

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


app.post(API_PREFIX + '/signup', async (req, res) => {
  const { username, password, confirmPassword } = req.body;

  // Validate user input
  if (!/^[a-zA-Z0-9]{6,}$/.test(username) || password.length < 5 || password.length > 10 || password !== confirmPassword) {
    return res.json({ status: 'Invalid data' });
  }

  // Check if the user already exists
  const userRef = db.collection('FIT2095Users').doc(username);
  const doc = await userRef.get();
  if (doc.exists) {
    return res.json({ status: 'User already exists' });
  }

  // Save the new user in Firebase
  await db.collection('FIT2095Users').doc(username).set({ username, password });
  res.json({ status: 'Signup successful' });
});

// Login route
app.post(API_PREFIX + '/login', async (req, res) => {
  const { username, password } = req.body;

  // Check if the user exists in the database
  const userRef = db.collection('FIT2095Users').doc(username);
  const doc = await userRef.get();
  if (!doc.exists || doc.data().password !== password) {
    return res.json({ status: 'Invalid username or password' });
  }

  // Save the user session
  req.session.user = { username };
  res.json({ status: 'Login successful' });
});

// Logout route
app.post(API_PREFIX + '/logout', (req, res) => {
  // Destroy the user session
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ status: 'Failed to logout' });
    }

    // Clear the session cookie
    res.clearCookie('connect.sid');  // Clear the session ID cookie to ensure logout

    return res.json({ status: 'Logout successful' });
  });
});

// Middleware to check if the user is authenticated
function isAuthenticated(req, res, next) {
  if (req.session.user) {
    next();
  } else {
    res.redirect(API_PREFIX + '/login');
  }
}

// Protecting routes, redirecting to login if not authenticated
app.get(API_PREFIX + '/protected-route', isAuthenticated, (req, res) => {
  res.json({ message: 'You have accessed a protected route' });
});

// Google Translate setup (make sure you have Google Cloud credentials)
const translate = new Translate();
const textToSpeechClient = new TextToSpeechClient(); // Google Text-to-Speech client

const {GoogleGenerativeAI} = require("@google/generative-ai")

const GEMINI_API_KEY = "AIzaSyDvZd2-5WsTiUhlhnl3OwVjLfIxRvYDqgI";

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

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
        // Generate AI response for the distance between Melbourne and the destination
        const prompt = `What is the distance between ${origin} and ${destination}? Give me the answer in km and in a sentence. Don't use formatting.`;
        const result = await model.generateContent(prompt);
        // console.log(result.response.text());
        socket.emit("distanceResult", { distance: result.response.text() });
      } catch (error) {
        socket.emit("distanceResult", { distance: "Who knows. I sure don't." });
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



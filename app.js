const express = require("express");
const path = require("path");
const mongoose = require('mongoose');
const session = require("express-session"); // For session management

const app = express();
app.use(express.json());
app.listen(8080);

///////////////////////////////
//// FIREBASE STARTS HERE//////
///////////////////////////////
const admin = require("firebase-admin");

//Get a reference to the private key
const serviceAccount = require("./service-account.json");

// initialize the access to Firebase
admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});
const db = admin.firestore()

const {getStats}= require("./controllers/statsController");
getStats()

// app.use(express.static(path.join(__dirname, "node_modules/bootstrap/dist/css")));
// app.use(express.static(path.join(__dirname, "resources")));
// app.use(express.urlencoded({ extended: true }));

const url = "mongodb://127.0.0.1:27017/mahathirA3"; //localhost
// const url = "mongodb://10.192.0.5:27017/mahathirA2";

async function connectDB(url) {
    await mongoose.connect(url);
    return ('Connected Successfully')
}

connectDB(url)
    .then(console.log)
    .catch((err) => console.log(err));



app.use(express.static(path.join(__dirname, 'dist/a3')));
    
const cors = require('cors');
app.use(cors());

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

app.get(API_PREFIX + "/stats", apiController.getStats);

app.get(API_PREFIX + '/packages/by-driver/:driverId', apiController.getPackagesByDriverId)
app.get(API_PREFIX + '/drivers/:driverId', apiController.getDriverByPackageId)

// app.get(API_PREFIX + "/stats")


// const constants = require("./models/constants")

// const driverRouter = require("./routes/driverRoutes");
// const packageRouter = require("./routes/packageRoutes");
// const apiRouter = require("./routes/apiRoutes");

// const { getDriverCount } = require("./controllers/driverController");
// const { getPackageCount } = require("./controllers/packageController");

// // Middleware to check if user is logged in
// app.use(session({
//   secret: 'MahathirFIT2095SecretKey', 
//   resave: false,
//   saveUninitialized: true,
// }));

// function isAuthenticated(req, res, next) {
//   if (req.session && req.session.user) {
//     return next();
//   } else {
//     if (req.originalUrl.startsWith(constants.URL_PREFIX + "/api")) {
//       if (req.originalUrl.startsWith(constants.URL_PREFIX + "/api/v1/login")){
//         return next();
//       }
//       // If it's an API request, return a JSON response
//       return res.status(401).json({ status: "Please login first" });
//     } else {
//       // For normal HTML routes, redirect to login
//       return res.redirect(constants.URL_PREFIX + "/login");
//     }
//   }
// }


// // Signup Route
// app.post(constants.URL_PREFIX + "/signup", async (req, res) => {
//   const { username, password, confirmPassword } = req.body;

//   // Validate username and password
//   if (!/^[a-zA-Z0-9]{6,}$/.test(username) || password.length < 5 || password.length > 10 || password !== confirmPassword) {
//       return res.redirect(constants.URL_PREFIX + "/invalid_data");
//   }

//   // Check if the user already exists
//   const userRef = db.collection("FIT2095Users").doc(username);
//   const doc = await userRef.get();
//   if (doc.exists) {
//       return res.redirect(constants.URL_PREFIX + "/invalid_data");
//   }

//   // Store new user in Firestore
//   await db.collection("FIT2095Users").doc(username).set({ username, password });
//   res.redirect(constants.URL_PREFIX + "/login");
// });

// // Login Route
// app.post(constants.URL_PREFIX + "/login", async (req, res) => {
//   const { username, password } = req.body;

//   // Check if the user exists in Firestore
//   const userRef = db.collection("FIT2095Users").doc(username);
//   const doc = await userRef.get();

//   if (!doc.exists || doc.data().password !== password) {
//       return res.redirect(constants.URL_PREFIX + "/invalid_data");
//   }

//   // Store user session
//   req.session.user = { username };
//   res.redirect("/");
// });

// // Middleware usage to protect routes
// app.use(constants.URL_PREFIX + "/drivers", isAuthenticated, driverRouter);
// app.use(constants.URL_PREFIX + "/packages", isAuthenticated, packageRouter);
// app.use(constants.URL_PREFIX + "/api/v1", isAuthenticated, apiRouter);

// app.get(constants.URL_PREFIX + "/signup", (req, res) => {
//   res.sendFile(constants.VIEWS_PATH + "/signup.html");
// });

// app.get(constants.URL_PREFIX + "/login", (req, res) => {
//   res.sendFile(constants.VIEWS_PATH + "/login.html");
// });

// // Invalid Data Page
// app.get(constants.URL_PREFIX + "/invalid_data", (req, res) => {
//   res.sendFile(constants.VIEWS_PATH + "/invalid_data.html");
// });

// // Logout Route
// app.get(constants.URL_PREFIX + "/logout", (req, res) => {
//   req.session.destroy();
//   res.redirect(constants.URL_PREFIX + "/login");
// });

// // API Endpoints
// app.post(constants.URL_PREFIX + "/api/v1/signup", async (req, res) => {
//   const { username, password, confirmPassword } = req.body;

//   // Validate and create user similar to above logic
//   if (!/^[a-zA-Z0-9]{6,}$/.test(username) || password.length < 5 || password.length > 10 || password !== confirmPassword) {
//       return res.json({ status: "Invalid data" });
//   }

//   const userRef = db.collection("FIT2095Users").doc(username);
//   const doc = await userRef.get();
//   if (doc.exists) {
//       return res.json({ status: "User already exists" });
//   }

//   await db.collection("FIT2095Users").doc(username).set({ username, password });
//   res.json({ status: "Signup successful" });
// });

// app.post(constants.URL_PREFIX + "/api/v1/login", async (req, res) => {
//   const { username, password } = req.body;

//   const userRef = db.collection("FIT2095Users").doc(username);
//   const doc = await userRef.get();

//   if (!doc.exists || doc.data().password !== password) {
//       return res.json({ status: "Invalid username or password" });
//   }

//   req.session.user = { username };
//   res.json({ status: "Login successful" });
// });

// app.use("/", express.static(path.join(__dirname, "dist/A3")));

// // app.get("/", async function (req, res) {
// //   try {
// //     const driverCount = await getDriverCount(); 
// //     const packageCount = await getPackageCount(); 

// //     res.render(constants.VIEWS_PATH + "/index.html", { driverCount: driverCount, packageCount: packageCount });
// //   } catch (error) {
// //     console.error("Error fetching counts:", error);
// //     res.status(500).send("An error occurred while fetching counts");
// //   }
// // });


// app.get(constants.URL_PREFIX + "/stats", isAuthenticated, async function (req, res) {
//   try {
//     const stats = await getStats();  // Wait for the stats to be fetched
//     // console.log(stats);
//     res.render(constants.VIEWS_PATH + "/stats.html", { stats: stats });  // Pass the fetched stats to the view
//   } catch (err) {
//     console.error("Error fetching stats:", err);
//     res.status(500).send("Error fetching stats");
//   }
// });


// app.get(constants.URL_PREFIX + "/invalid_data", function (req, res) {
//   res.sendFile(constants.VIEWS_PATH + "/invalid_data.html");
// });

// app.get(constants.URL_PREFIX + "/error", function (req, res) {
//   res.sendFile(constants.VIEWS_PATH + "/error.html");
// });

// app.get("*", function (req, res) {
//   res.sendFile(constants.VIEWS_PATH + "/404.html");
// });
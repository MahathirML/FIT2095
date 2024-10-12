const express = require("express");
const path = require("path");
const mongoose = require('mongoose');

const app = express();
app.use(express.json());
app.listen(8080);

const admin = require("firebase-admin");

//Get a reference to the private key
const serviceAccount = require("./service-account.json");

// initialize the access to Firebase
admin.initializeApp({
    credential: admin.credential.cert(serviceAccount)
});
const db = admin.firestore()

const {getStats}= require("./controllers/statsController");

const url = "mongodb://127.0.0.1:27017/mahathirA3"; //localhost
// const url = "mongodb://10.192.0.5:27017/mahathirA2"; //VM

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

// Update routes
app.get(API_PREFIX + '/packages/by-driver/:driverId', apiController.getPackagesByDriverId)
app.get(API_PREFIX + '/drivers/:driverId', apiController.getDriverByPackageId)


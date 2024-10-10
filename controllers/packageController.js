const constants = require("../models/constants"); // Importing constants
const Package = require("../models/Package"); // Mongoose Package model
const Driver = require("../models/Driver"); // Mongoose Driver model
const path = require("path");

// Importing stats functions from statsController.js
const statsController = require("./statsController");

module.exports = {
  getPackageCount: async function () {
    try {
      const packageCount = await Package.countDocuments(); // Count the number of documents in the Package collection
      await statsController.incrementRetrieveCount(); // Increment retrieve count
      return packageCount;
    } catch (error) {
      console.error("Error counting packages:", error);
    }
  },

  // Fetch and display all packages from the database
  getAllPackages: async function (req, res) {
    try {
      const packagesDatabase = await Package.find(); // Fetch all packages from the database
      await statsController.incrementRetrieveCount(); // Increment retrieve count
      res.render(path.join(constants.VIEWS_PATH, "packageViews/packages.html"), { db: packagesDatabase });
    } catch (error) {
      console.error("Error fetching packages:", error);
      res.redirect(constants.URL_PREFIX + "/error");
    }
  },

  // Display form to add a package
  showAddPackageForm: async function (req, res) {
    try {
      const driversDatabase = await Driver.find(); // Fetch all drivers for selection
      await statsController.incrementRetrieveCount(); // Increment retrieve count
      res.render(path.join(constants.VIEWS_PATH, "packageViews/add_package.html"), { drivers: driversDatabase });
    } catch (error) {
      console.error("Error fetching drivers:", error);
      res.redirect(constants.URL_PREFIX + "/error");
    }
  },

  // Add a new package
  addPackage: async function (req, res) {
    const { package_title, package_weight, package_destination, description, isAllocated, driver_id } = req.body;

    // Validation for missing fields
    if (!package_title || !package_weight || !package_destination || !isAllocated || !driver_id) {
      return res.redirect(constants.URL_PREFIX + "/invalid_data");
    }

    try {
      // Find the driver by driver_id (not the ObjectId)
      const driver = await Driver.findOne({ driver_id: driver_id }); 

      // Check if the driver exists
      if (!driver) {
        console.log("Driver not found");
        return res.redirect(constants.URL_PREFIX + "/invalid_data");
      }

      // Create and save the new package
      const newPackage = new Package({
        package_title,
        package_weight: parseFloat(package_weight),
        package_destination,
        description,
        isAllocated: isAllocated === "true",
        driver_id: driver._id // Use the ObjectId from the driver document
      });

      await newPackage.save(); // Save to MongoDB
      await Driver.findByIdAndUpdate(driver._id, {
        $push: { assigned_packages: newPackage._id }
      });

      await statsController.incrementCreateCount(); // Increment create count
      res.redirect(constants.URL_PREFIX + "/packages");
    } catch (error) {
      console.error("Error adding package:", error);
      res.redirect(constants.URL_PREFIX + "/error");
    }
  },

  // Display form to delete a package
  showDeletePackageForm: function (req, res) {
    res.sendFile(path.join(constants.VIEWS_PATH, "packageViews/delete_package.html"));
  },

  // Delete a package by ID
  deletePackageByPost: async function (req, res) {
    const idToDelete = req.body.package_id;
    
    if (!idToDelete) {
      return res.redirect(constants.URL_PREFIX + "/invalid_data");
    }

    try {
      const result = await Package.findOneAndDelete({ _id: idToDelete });
      await Driver.updateMany(
        { assigned_packages: idToDelete },
        { $pull: { assigned_packages: idToDelete } }
      );
      await statsController.incrementDeleteCount(); // Increment delete count
      if (result) {
        res.redirect(constants.URL_PREFIX + "/packages");
      } else {
        res.redirect(constants.URL_PREFIX + "/invalid_data");
      }
    } catch (error) {
      console.error("Error deleting package:", error);
      res.redirect(constants.URL_PREFIX + "/error");
    }
  }
};
